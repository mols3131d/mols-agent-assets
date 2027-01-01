import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(
  new URL(
    "../../../../src/rulesync/skills/mols-worktree-add/scripts/worktree-add.mjs",
    import.meta.url,
  ),
);

function repository(t) {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "worktree test ")));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const repo = join(root, "상점");
  const trees = `${repo}.worktrees`;
  const remote = join(root, "remote");
  // Keep Git isolated from the developer's hooks, global settings and index.
  const env = {
    PATH: process.env.PATH,
    SystemRoot: process.env.SystemRoot,
    HOME: root,
    GIT_CONFIG_NOSYSTEM: "1",
    GIT_AUTHOR_NAME: "Test",
    GIT_AUTHOR_EMAIL: "test@example.invalid",
    GIT_COMMITTER_NAME: "Test",
    GIT_COMMITTER_EMAIL: "test@example.invalid",
  };

  function git(cwd, ...args) {
    return execFileSync("git", args, { cwd, env, encoding: "utf8" }).trim();
  }

  function run(cwd, ...args) {
    const result = spawnSync(process.execPath, [cli, ...args], {
      cwd,
      env,
      encoding: "utf8",
    });
    assert.ifError(result.error);
    return result;
  }

  function connect(name = "origin") {
    git(root, "clone", "-q", repo, remote);
    git(remote, "switch", "-qc", "trunk");
    git(repo, "remote", "add", name, remote);
  }

  git(root, "init", "-q", "-b", "main", repo);
  git(repo, "commit", "-qm", "initial", "--allow-empty");
  return { root, repo, trees, remote, git, run, connect };
}

function expectSuccess(result, path) {
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, `${path}\n`);
}

function expectFailure(result, reason) {
  assert.equal(result.status, 1, result.stderr);
  assert.equal(result.stdout, "");
  assert.match(result.stderr, reason);
}

function expectReview(result) {
  assert.equal(result.status, 2, result.stderr);
  assert.equal(result.stdout, "");
  return JSON.parse(result.stderr);
}

function installHook(repo, name, source) {
  writeFileSync(join(repo, ".git", "hooks", name), `#!/bin/sh\n${source}\n`, {
    mode: 0o755,
  });
}

// New branches

test("explicit base from a linked checkout uses the primary sibling and preserves dirty files", (t) => {
  const { repo, trees, root, git, run } = repository(t);
  const current = join(root, "other");
  git(repo, "worktree", "add", "-q", "-b", "feat/auth", current);
  git(current, "commit", "-qm", "auth", "--allow-empty");
  const dirty = join(current, "notes");
  writeFileSync(dirty, "draft");
  const target = join(trees, "min-feat-auth-api");
  expectSuccess(
    run(current, "min/feat/auth-api", "--base", "feat/auth"),
    target,
  );
  assert.equal(
    git(target, "rev-parse", "HEAD"),
    git(current, "rev-parse", "HEAD"),
  );
  assert.equal(git(target, "branch", "--show-current"), "min/feat/auth-api");
  assert.equal(readFileSync(dirty, "utf8"), "draft");
  assert.equal(existsSync(join(target, "notes")), false);
});

for (const name of ["origin", "upstream"]) {
  test(`fetch the live default from ${name} without tracking it`, (t) => {
    const { repo, trees, remote, git, run, connect } = repository(t);
    connect(name);
    if (name === "origin") git(repo, "remote", "add", "mirror", "missing");
    git(repo, "fetch", "-q", name);
    git(repo, "remote", "set-head", name, "main");
    git(remote, "commit", "-qm", "new trunk", "--allow-empty");
    git(repo, "switch", "-qc", "feat/auth");
    git(repo, "commit", "-qm", "local only", "--allow-empty");
    const path = join(trees, "feat-auth-api");
    expectSuccess(run(repo, "feat/auth-api"), path);
    assert.equal(
      git(path, "rev-parse", "HEAD"),
      git(remote, "rev-parse", "trunk"),
    );
    assert.equal(
      git(
        path,
        "for-each-ref",
        "--format=%(upstream)",
        "refs/heads/feat/auth-api",
      ),
      "",
    );
    assert.equal(git(repo, "branch", "--show-current"), "feat/auth");
  });
}

test("explicit base wins over a different remote default and the current HEAD", (t) => {
  const { repo, trees, remote, git, run, connect } = repository(t);
  connect();
  git(remote, "commit", "-qm", "remote", "--allow-empty");
  git(repo, "branch", "base");
  git(repo, "commit", "-qm", "current", "--allow-empty");
  const before = git(repo, "rev-parse", "HEAD");
  const target = join(trees, "task");
  expectSuccess(run(repo, "task", "--base", "base"), target);
  assert.equal(
    git(target, "rev-parse", "HEAD"),
    git(repo, "rev-parse", "base"),
  );
  assert.equal(
    git(target, "for-each-ref", "--format=%(upstream)", "refs/heads/task"),
    "",
  );
  assert.equal(git(repo, "rev-parse", "HEAD"), before);
});

test("a force-pushed remote default branch updates the fetched base cleanly", (t) => {
  const { repo, trees, remote, git, run, connect } = repository(t);
  connect();
  git(remote, "commit", "-qm", "v1", "--allow-empty");
  git(repo, "fetch", "-q", "origin");
  git(remote, "commit", "--amend", "-qm", "v2", "--allow-empty");
  const target = join(trees, "task");
  expectSuccess(run(repo, "task"), target);
  assert.equal(
    git(target, "rev-parse", "HEAD"),
    git(remote, "rev-parse", "trunk"),
  );
});

test("a remote without a default branch needs an explicit base", (t) => {
  const { repo, trees, remote, git, run, connect } = repository(t);
  connect();
  git(remote, "symbolic-ref", "HEAD", "refs/heads/missing");
  expectFailure(run(repo, "task"), /default branch/i);
  assert.equal(git(repo, "branch", "--list", "task"), "");
  assert.ok(!existsSync(trees));
  expectSuccess(run(repo, "task", "--base", "main"), join(trees, "task"));
});

test("no implicit local base or arbitrary remote fallback", (t) => {
  const { repo, trees, git, run } = repository(t);
  expectFailure(run(repo, "task"), /--base/);
  assert.equal(git(repo, "branch", "--list", "task"), "");
  assert.ok(!existsSync(trees));
  git(repo, "remote", "add", "fork", "missing");
  git(repo, "remote", "add", "upstream", "also-missing");
  expectFailure(run(repo, "task"), /Ambiguous remotes/);
  assert.equal(git(repo, "branch", "--list", "task"), "");
  assert.ok(!existsSync(trees));
});

test("an unreachable remote never falls back to a cached branch", (t) => {
  const { repo, trees, git, run, connect } = repository(t);
  connect();
  git(repo, "fetch", "-q", "origin");
  git(repo, "remote", "set-head", "origin", "trunk");
  git(repo, "remote", "set-url", "origin", "missing");
  expectFailure(run(repo, "task"), /missing/);
  assert.equal(git(repo, "branch", "--list", "task"), "");
  assert.ok(!existsSync(trees));
});

test("a fetch that cannot update the default ref stops before branch creation", (t) => {
  const { repo, trees, remote, git, run, connect } = repository(t);
  connect();
  git(repo, "fetch", "-q", "origin");
  git(remote, "commit", "-qm", "update", "--allow-empty");
  // Simulate a stale remote ref that blocks the fetched branch.
  git(repo, "update-ref", "-d", "refs/remotes/origin/trunk");
  git(repo, "update-ref", "refs/remotes/origin/trunk/old", "HEAD");
  expectFailure(run(repo, "task"), /origin\/trunk/);
  assert.equal(git(repo, "branch", "--list", "task"), "");
  assert.ok(!existsSync(trees));
});

test("invalid inputs do not create a worktree or fall back to another base", (t) => {
  const { repo, trees, git, run, connect } = repository(t);
  connect();
  for (const args of [
    ["../escape"],
    ["@"],
    ["--bad"],
    ["task", "--base", ""],
    ["task", "--base", "missing"],
    ["task", "--base", "main", "--base", "HEAD"],
    ["task", "--reuse-local", "abc", "--approve-remote", "origin@abc"],
  ]) {
    const result = run(repo, ...args);
    assert.equal(result.status, 1, JSON.stringify(args));
    assert.equal(result.stdout, "");
  }
  assert.equal(git(repo, "branch", "--list", "task", "@"), "");
  assert.ok(!existsSync(trees));
});

// Local review and reuse

test("a local tracking branch needs identity review, not remote approval", (t) => {
  const { repo, trees, git, run, connect } = repository(t);
  connect();
  git(repo, "fetch", "-q", "origin");
  git(repo, "branch", "-q", "--track", "trunk", "origin/trunk");
  git(repo, "commit", "-qm", "advance main", "--allow-empty");
  git(repo, "remote", "set-url", "origin", "offline");
  const info = expectReview(run(repo, "trunk"));
  assert.equal(info.ref, "refs/heads/trunk");
  assert.equal(info.commit, git(repo, "rev-parse", "trunk"));
  assert.match(info.log, /initial/);
  const target = join(trees, "trunk");
  assert.ok(!existsSync(target));
  expectSuccess(run(repo, "trunk", "--reuse-local", info.commit), target);
  assert.equal(git(target, "rev-parse", "HEAD"), info.commit);
  assert.equal(
    git(target, "rev-parse", "--abbrev-ref", "@{upstream}"),
    "origin/trunk",
  );
});

for (const standard of [true, false]) {
  test(`reuse a dirty worktree without moving it (standard path: ${standard})`, (t) => {
    const { repo, trees, root, git, run } = repository(t);
    const expected = join(trees, "fix-header");
    const path = standard ? expected : join(root, "이전 작업");
    git(repo, "worktree", "add", "-q", "-b", "fix/header", path);
    writeFileSync(join(path, "notes"), "draft");
    const info = expectReview(run(repo, "fix/header"));
    assert.equal(info.worktree, path);
    assert.equal(info.target, expected);
    assert.match(info.status, /notes/);
    const before = git(repo, "worktree", "list", "--porcelain");
    expectSuccess(run(repo, "fix/header", "--reuse-local", info.commit), path);
    assert.equal(git(repo, "worktree", "list", "--porcelain"), before);
    assert.equal(readFileSync(join(path, "notes"), "utf8"), "draft");
  });
}

test("a stale local decision cannot create a checkout or a replacement branch", (t) => {
  const { repo, trees, git, run } = repository(t);
  git(repo, "branch", "task");
  const info = expectReview(run(repo, "task"));
  git(repo, "commit", "-qm", "unrelated", "--allow-empty");
  git(repo, "branch", "-f", "task");
  const retry = () => run(repo, "task", "--reuse-local", info.commit);
  expectFailure(retry(), /changed/);
  git(repo, "branch", "-D", "task");
  expectFailure(retry(), /changed/);
  assert.equal(git(repo, "branch", "--list", "task"), "");
  assert.ok(!existsSync(trees));
});

test("two checkouts of one branch are ambiguous even at the same commit", (t) => {
  const { repo, root, git, run } = repository(t);
  const first = join(root, "first");
  const second = join(root, "second");
  git(repo, "worktree", "add", "-q", "-b", "task", first);
  const decision = expectReview(run(repo, "task"));
  git(repo, "worktree", "add", "-q", "--force", second, "task");
  writeFileSync(join(second, "notes"), "independent draft");
  const before = git(repo, "worktree", "list", "--porcelain");
  expectFailure(
    run(repo, "task", "--reuse-local", decision.commit),
    /multiple worktrees/i,
  );
  expectFailure(run(repo, "task"), /multiple worktrees/i);
  assert.equal(git(repo, "worktree", "list", "--porcelain"), before);
  assert.equal(
    readFileSync(join(second, "notes"), "utf8"),
    "independent draft",
  );
});

for (const locked of [false, true]) {
  test(`a missing registered checkout cannot resolve to its parent repo (locked: ${locked})`, (t) => {
    const { repo, trees, git, run } = repository(t);
    const nested = join(repo, "old");
    git(repo, "worktree", "add", "-q", "-b", "old", nested);
    if (locked) git(repo, "worktree", "lock", nested);
    const commit = git(repo, "rev-parse", "old");
    rmSync(nested, { recursive: true });
    mkdirSync(nested);
    expectFailure(run(repo, "old"), /worktree/i);
    expectFailure(run(repo, "old", "--reuse-local", commit), /worktree/i);
    assert.ok(!existsSync(trees));
  });
}

// Remote approval

test("remote-only branch requires approval for the selected remote and current tip", (t) => {
  const { repo, trees, remote, git, run, connect } = repository(t);
  connect();
  git(remote, "switch", "-qc", "feat/export");
  git(remote, "commit", "-qm", "PDF layout", "--allow-empty");
  const info = expectReview(run(repo, "feat/export", "--base", "main"));
  assert.equal(info.ref, "refs/remotes/origin/feat/export");
  assert.equal(info.commit, git(remote, "rev-parse", "HEAD"));
  assert.match(info.log, /PDF layout/);
  expectFailure(
    run(repo, "feat/export", "--reuse-local", info.commit),
    /changed/,
  );
  const approve = (oid) =>
    run(repo, "feat/export", "--approve-remote", `origin@${oid}`);
  git(remote, "commit", "--amend", "-qm", "rewritten purpose", "--allow-empty");
  expectFailure(approve(info.commit), /changed/);
  assert.equal(git(repo, "branch", "--list", "feat/export"), "");
  assert.ok(!existsSync(trees));
  const latest = expectReview(run(repo, "feat/export"));
  assert.match(latest.log, /rewritten purpose/);
  const path = join(trees, "feat-export");
  expectSuccess(approve(latest.commit), path);
  assert.equal(git(path, "rev-parse", "HEAD"), latest.commit);
  assert.equal(
    git(path, "rev-parse", "--abbrev-ref", "@{upstream}"),
    "origin/feat/export",
  );
});

test("remote approval never creates a new branch when the approved source disappears", (t) => {
  const { repo, trees, remote, git, run, connect } = repository(t);
  connect();
  git(remote, "branch", "task");
  const info = expectReview(run(repo, "task"));
  git(remote, "branch", "-D", "task");
  expectFailure(
    run(repo, "task", "--approve-remote", `origin@${info.commit}`),
    /changed/,
  );
  assert.equal(git(repo, "branch", "--list", "task"), "");
  assert.ok(!existsSync(trees));
});

test("approval for a different remote cannot be replayed at the same commit", (t) => {
  const { repo, trees, git, run, connect } = repository(t);
  connect("upstream");
  const info = expectReview(run(repo, "trunk"));
  git(repo, "remote", "rename", "upstream", "origin");
  expectFailure(
    run(repo, "trunk", "--approve-remote", `upstream@${info.commit}`),
    /changed/,
  );
  assert.equal(git(repo, "branch", "--list", "trunk"), "");
  assert.ok(!existsSync(trees));
});

test("a new local branch takes precedence over an earlier remote approval", (t) => {
  const { repo, trees, git, run, connect } = repository(t);
  connect();
  const info = expectReview(run(repo, "trunk"));
  git(repo, "branch", "trunk", info.commit);
  expectFailure(
    run(repo, "trunk", "--approve-remote", `origin@${info.commit}`),
    /changed/,
  );
  assert.ok(!existsSync(trees));
  const local = expectReview(run(repo, "trunk"));
  assert.equal(local.ref, "refs/heads/trunk");
  assert.equal(local.commit, info.commit);
});

// Path conflicts

test("different branches mapping to one path cannot share a checkout", (t) => {
  const { repo, trees, git, run } = repository(t);
  const target = join(trees, "feat-a-b");
  git(repo, "worktree", "add", "-q", "-b", "feat-a/b", target);
  expectFailure(run(repo, "feat/a-b", "--base", "main"), /conflict/);
  assert.equal(git(repo, "branch", "--list", "feat/a-b"), "");
  assert.equal(git(target, "branch", "--show-current"), "feat-a/b");
});

test("existing directories stay untouched", (t) => {
  const { repo, trees, git, run } = repository(t);
  const path = join(trees, "task");
  mkdirSync(path, { recursive: true });
  const attempt = () =>
    expectFailure(run(repo, "task", "--base", "main"), /conflict/);
  attempt();
  writeFileSync(join(path, "notes"), "keep");
  attempt();
  assert.equal(readFileSync(join(path, "notes"), "utf8"), "keep");
  assert.equal(git(repo, "branch", "--list", "task"), "");
});

// Hook failure

test("failed checkout hook leaves a reviewable worktree, not a successful result", (t) => {
  const { repo, trees, git, run } = repository(t);
  const path = join(trees, "task");
  installHook(repo, "post-checkout", "echo 'setup failed' >&2\nexit 1");
  expectFailure(run(repo, "task", "--base", "main"), /setup failed/);
  assert.equal(git(path, "branch", "--show-current"), "task");
  const info = expectReview(run(repo, "task"));
  assert.equal(info.worktree, path);
  expectSuccess(run(repo, "task", "--reuse-local", info.commit), path);
});
