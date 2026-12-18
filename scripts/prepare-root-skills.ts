import { cpSync, mkdirSync, mkdtempSync, renameSync, rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const localSkills = [
  "mols-agent-asset",
  "mols-blurb",
  "mols-stl",
  "mols-documentation",
  "mols-documentation-template",
  "mols-code-review",
  "mols-code-review-multi-perspective",
  "mols-code-review-response",
];
const source = fileURLToPath(
  new URL("../src/rulesync/skills/", import.meta.url),
);
const overlay = fileURLToPath(
  new URL("../.local/rulesync-root/", import.meta.url),
);
const destination = join(overlay, "skills");

mkdirSync(overlay, { recursive: true });
const staging = mkdtempSync(join(overlay, ".skills-"));
try {
  for (const skill of localSkills) {
    cpSync(join(source, skill), join(staging, skill), { recursive: true });
  }
  rmSync(destination, { recursive: true, force: true });
  renameSync(staging, destination);
} finally {
  rmSync(staging, { recursive: true, force: true });
}

const curated = fileURLToPath(
  new URL("../.rulesync/skills/.curated/", import.meta.url),
);
for (const skill of [...localSkills, "mols-agent-asset-review"]) {
  rmSync(join(curated, skill), { recursive: true, force: true });
}
