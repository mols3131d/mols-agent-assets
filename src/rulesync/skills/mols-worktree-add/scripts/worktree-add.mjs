import { execFileSync } from "node:child_process";
import { lstatSync } from "node:fs";
import { join, normalize } from "node:path";
import { parseArgs } from "node:util";

function git(...args) {
  return execFileSync("git", args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).replace(/\n$/, "");
}

function parseRequest() {
  const { positionals, values, tokens } = parseArgs({
    tokens: true,
    allowPositionals: true,
    options: {
      base: { type: "string" },
      "reuse-local": { type: "string" },
      "approve-remote": { type: "string" },
    },
  });
  const options = tokens.filter((token) => token.kind === "option");
  if (options.length > 1 || options[0]?.value === "") {
    throw new Error(
      "Provide at most one nonempty --base, --reuse-local or --approve-remote",
    );
  }
  const [branch] = positionals;
  if (
    positionals.length !== 1 ||
    branch === "@" ||
    git("check-ref-format", "--branch", branch) !== branch
  ) {
    throw new Error("Expected one literal branch name");
  }
  return {
    branch,
    base: values.base,
    reuseLocal: values["reuse-local"],
    approveRemote: values["approve-remote"],
  };
}

function listWorktrees() {
  return git("worktree", "list", "--porcelain", "-z")
    .split("\0\0")
    .filter(Boolean)
    .map((record) => {
      const [location, ...fields] = record.split("\0");
      const branch = fields.find((field) => field.startsWith("branch "));
      return {
        path: normalize(location.slice("worktree ".length)),
        ref: branch?.slice("branch ".length),
        bare: fields.includes("bare"),
        prunable: fields.some(
          (field) => field === "prunable" || field.startsWith("prunable "),
        ),
      };
    });
}

function checkTarget(target, entries) {
  // Git accepts an existing empty directory. Only use an unclaimed path.
  if (
    entries.some((entry) => entry.path === target) ||
    lstatSync(target, { throwIfNoEntry: false })
  ) {
    throw new Error(`Path conflict: ${target}`);
  }
}

function locateWorktree(branch) {
  const entries = listWorktrees();
  const [primary] = entries;
  if (primary.bare) throw new Error("A primary working tree is required");

  const target = join(`${primary.path}.worktrees`, branch.replaceAll("/", "-"));
  const matches = entries.filter(
    (entry) => entry.ref === `refs/heads/${branch}`,
  );
  if (matches.length > 1) {
    const paths = matches.map((entry) => entry.path).join(", ");
    throw new Error(`Multiple worktrees for ${branch}: ${paths}`);
  }
  const existing = matches[0];
  if (
    existing &&
    (existing.prunable ||
      !lstatSync(join(existing.path, ".git"), { throwIfNoEntry: false }))
  ) {
    throw new Error(`Invalid worktree for ${branch}: ${existing.path}`);
  }
  if (!existing) checkTarget(target, entries);
  return { target, existing: existing?.path };
}

function requestReview({ ref, commit, target, worktree }) {
  const log = git(
    "log",
    "-4",
    "--format=%h %as %an %s",
    "--stat",
    commit,
    "--",
  );
  const status = worktree
    ? git("-C", worktree, "--no-optional-locks", "status", "--short")
    : undefined;
  console.error(JSON.stringify({ ref, commit, target, worktree, log, status }));
  process.exitCode = 2;
}

function selectRemote() {
  const names = git("remote").split("\n").filter(Boolean);
  if (names.includes("origin")) return "origin";
  if (names.length > 1) throw new Error("Ambiguous remotes without origin");
  return names[0];
}

function lookupRemote(remote, branch) {
  const ref = `refs/heads/${branch}`;
  const refs = git("ls-remote", "--symref", "--", remote, "HEAD", ref);
  return {
    hasBranch: refs.split("\n").some((line) => line.endsWith(`\t${ref}`)),
    defaultBranch: refs.match(/^ref: refs\/heads\/(.+)\tHEAD$/m)?.[1],
  };
}

function resolveCommit(revision) {
  return git(
    "rev-parse",
    "--verify",
    "--end-of-options",
    `${revision}^{commit}`,
  );
}

function fetchBranch(remote, branch) {
  const ref = `refs/remotes/${remote}/${branch}`;
  git(
    "fetch",
    "--no-tags",
    "--no-prune",
    "--no-recurse-submodules",
    "--",
    remote,
    `+refs/heads/${branch}:${ref}`,
  );
  return { ref, commit: resolveCommit(ref) };
}

function newBranchBase(base, remote, defaultBranch) {
  if (base) return resolveCommit(base);
  if (!defaultBranch)
    throw new Error("No remote default branch. Specify --base.");
  return fetchBranch(remote, defaultBranch).commit;
}

function createBranch({ branch, base, approveRemote }, target) {
  const remote = selectRemote();
  // Even with an explicit base, an unfetched namesake needs review.
  const refs = remote && lookupRemote(remote, branch);
  const upstream = refs?.hasBranch ? fetchBranch(remote, branch) : null;
  if (
    approveRemote &&
    (!upstream || approveRemote !== `${remote}@${upstream.commit}`)
  ) {
    throw new Error("Remote branch changed. Inspect again.");
  }
  if (upstream && !approveRemote) return requestReview({ ...upstream, target });

  if (upstream) {
    git("worktree", "add", "--track", "-b", branch, "--", target, upstream.ref);
  } else {
    const commit = newBranchBase(base, remote, refs?.defaultBranch);
    git("worktree", "add", "--no-track", "-b", branch, "--", target, commit);
  }
  console.log(target);
}

function addWorktree(request) {
  const { branch, reuseLocal, approveRemote } = request;
  const { target, existing } = locateWorktree(branch);
  const localCommit = git(
    "branch",
    "--list",
    "--format=%(objectname)",
    "--",
    branch,
  );

  if (reuseLocal && reuseLocal !== localCommit) {
    throw new Error("Local branch changed. Inspect again.");
  }
  if (!localCommit) {
    if (existing) throw new Error(`Unborn worktree branch: ${branch}`);
    return createBranch(request, target);
  }

  if (approveRemote) throw new Error("Local branch changed. Inspect again.");
  if (!reuseLocal) {
    return requestReview({
      ref: `refs/heads/${branch}`,
      commit: localCommit,
      target,
      worktree: existing,
    });
  }

  if (!existing) git("worktree", "add", "--", target, branch);
  console.log(existing ?? target);
}

try {
  addWorktree(parseRequest());
} catch (error) {
  console.error(error.stderr?.trim() || error.message);
  process.exitCode = 1;
}
