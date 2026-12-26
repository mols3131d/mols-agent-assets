import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(
  new URL(
    "../../../../src/rulesync/skills/mols-blurb/scripts/count-chars.ts",
    import.meta.url,
  ),
);

test("count the Japanese prolonged sound mark once per grapheme with weight 2", () => {
  for (const input of ["ー", "ー\u0301"]) {
    const result = spawnSync(process.execPath, [cli, "-n", input], {
      encoding: "utf8",
    });
    assert.equal(result.status, 0);
    assert.equal(result.stdout, "2\n");
  }
});

for (const [length, level] of [
  [15, "ERROR"],
  [16, "OK"],
  [512, "OK"],
  [513, "WARN"],
  [1024, "WARN"],
  [1025, "ERROR"],
]) {
  test(`report ${level} at weighted length ${length} with or without ー`, () => {
    for (const kana of ["ー", "ウ"]) {
      const input = kana + "a".repeat(length - 2);
      const result = spawnSync(process.execPath, [cli, input], {
        encoding: "utf8",
      });
      const line = `[${level}] ${length}\n`;
      assert.equal(result.status, level === "ERROR" ? 1 : 0);
      assert.equal(result.stdout, level === "OK" ? line : "");
      assert.equal(result.stderr, level === "OK" ? "" : line);
    }
  });
}
