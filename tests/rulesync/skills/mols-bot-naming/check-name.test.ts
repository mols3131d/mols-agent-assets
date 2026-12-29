import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, type TestContext, test } from "node:test";

const cli = join(
  import.meta.dirname,
  "../../../../src/rulesync/skills/mols-bot-naming/scripts/check-name.ts",
);

function workspace(t: TestContext): string {
  const cwd = mkdtempSync(join(tmpdir(), "mols-bot-naming-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  return cwd;
}

function run(cwd: string, args: string[], script = cli) {
  return spawnSync(process.execPath, [script, ...args], {
    cwd,
    encoding: "utf8",
  });
}

function output(cwd: string, args: string[], script = cli): string {
  const result = run(cwd, args, script);
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stderr, "");
  return result.stdout;
}

function check(cwd: string, ...names: string[]) {
  return JSON.parse(output(cwd, ["--json", "-o", "-", ...names]));
}

function expectedRow(
  name: string,
  keys: string,
  strokes: number,
  columns: string,
  verdict: "recommended" | "allowed" | "rejected",
  reason: string | null = null,
) {
  return {
    name,
    syllables: name.length,
    keys,
    strokes,
    columns: columns.split(" "),
    verdict,
    reason,
  };
}

const saki = expectedRow("사키", "tkzl", 4, "L5 R4 L1 R5", "recommended");
const yuki = expectedRow("유키", "dbzl", 4, "L3 R1 L1 R5", "recommended");
const anna = expectedRow("안나", "dkssk", 5, "L3 R4 L2 L2 R4", "allowed");
const ssaki = expectedRow("싸키", "Tkzl", 5, "L5 R4 L1 R5", "allowed");
const hibiki = expectedRow(
  "히비키",
  "glqlzl",
  6,
  "L5 R5 L1 R5 L1 R5",
  "allowed",
);
const anja = expectedRow(
  "안자",
  "dkswk",
  5,
  "L3 R4 L2 L2 R4",
  "rejected",
  "same_column_twice",
);
const hibikkin = expectedRow(
  "히비낀",
  "glqlRls",
  8,
  "L5 R5 L1 R5 L4 R5 L2",
  "rejected",
  "stroke_count_out_of_range",
);

describe("한글 분해와 두벌식 키 매핑", () => {
  for (const [part, syllables, expectedKeys] of [
    [
      "초성",
      "가까나다따라마바빠사싸아자짜차카타파하",
      "rk Rk sk ek Ek fk ak qk Qk tk Tk dk wk Wk ck zk xk vk gk",
    ],
    [
      "중성",
      "아애야얘어에여예오와왜외요우워웨위유으의이",
      "dk do di dO dj dp du dP dh dhk dho dhl dy dn dnj dnp dnl db dm dml dl",
    ],
    [
      "종성",
      "가각갂갃간갅갆갇갈갉갊갋갌갍갎갏감갑값갓갔강갖갗갘같갚갛",
      "rk rkr rkR rkrt rks rksw rksg rke rkf rkfr rkfa rkfq rkft rkfx rkfv rkfg rka rkq rkqt rkt rkT rkd rkw rkc rkz rkx rkv rkg",
    ],
  ] as const) {
    test(`${part} 전체의 키열`, (t) => {
      const rows = check(
        workspace(t),
        ...Array.from(syllables, (letter) => `나${letter}`),
      );
      const keys = expectedKeys.split(" ");
      assert.equal(rows.length, keys.length);
      keys.forEach((expected, index) => {
        assert.equal(rows[index].keys, `sk${expected}`, syllables[index]);
      });
    });
  }

  test("두벌식 영문 키 26개를 지정한 열에 배정한다", (t) => {
    const samples = [
      ["뷰묘", "qbay", "L1 R1 L1 R2"],
      ["코주", "zhwn", "L1 R2 L2 R2"],
      ["녀터", "suxj", "L2 R3 L2 R3"],
      ["드야", "emdi", "L3 R3 L3 R4"],
      ["차개", "ckro", "L3 R4 L4 R5"],
      ["리페", "flvp", "L4 R5 L4 R5"],
      ["사하", "tkgk", "L5 R4 L5 R4"],
    ] as const;
    const rows = check(workspace(t), ...samples.map(([name]) => name));
    for (const [index, [name, keys, columns]] of samples.entries()) {
      assert.equal(rows[index].keys, keys, name);
      assert.deepEqual(rows[index].columns, columns.split(" "), name);
    }
  });

  test("복합 모음 ㅘ를 두 타로 계산한다", (t) => {
    assert.deepEqual(check(workspace(t), "화나"), [
      expectedRow("화나", "ghksk", 5, "L5 R2 R4 L2 R4", "allowed"),
    ]);
  });
});

describe("Shift 타수와 열 순서", () => {
  for (const [plain, shifted, keys, strokes, columns, verdict] of [
    ["사키", "싸키", "Tkzl", 5, "L5 R4 L1 R5", "allowed"],
    ["가가", "까까", "RkRk", 6, "L4 R4 L4 R4", "allowed"],
    ["다나", "따나", "Eksk", 5, "L3 R4 L2 R4", "allowed"],
    ["바나", "빠나", "Qksk", 5, "L1 R4 L2 R4", "allowed"],
    ["자나", "짜나", "Wksk", 5, "L2 R4 L2 R4", "allowed"],
    ["에나", "예나", "dPsk", 5, "L3 R5 L2 R4", "allowed"],
    ["애나", "얘나", "dOsk", 5, "L3 R5 L2 R4", "allowed"],
    ["히비기", "히비끼", "glqlRl", 7, "L5 R5 L1 R5 L4 R5", "allowed"],
    ["히비긴", "히비낀", "glqlRls", 8, "L5 R5 L1 R5 L4 R5 L2", "rejected"],
  ] as const) {
    test(`${plain} → ${shifted} · 열은 같고 Shift를 포함해 ${strokes}타`, (t) => {
      const [base, modified] = check(workspace(t), plain, shifted);
      assert.equal(base.keys, keys.toLowerCase());
      assert.equal(base.strokes, keys.length);
      assert.deepEqual(base.columns, columns.split(" "));
      assert.deepEqual(
        modified,
        expectedRow(
          shifted,
          keys,
          strokes,
          columns,
          verdict,
          verdict === "rejected" ? "stroke_count_out_of_range" : null,
        ),
      );
    });
  }
});

describe("음절·타수 경계와 열 이동", () => {
  for (const row of [
    saki,
    yuki,
    hibiki,
    anna,
    expectedRow("카린", "zkfls", 5, "L1 R4 L4 R5 L2", "allowed"),
    expectedRow("렌카", "fpszk", 5, "L4 R5 L2 L1 R4", "allowed"),
    expectedRow("린다", "flsek", 5, "L4 R5 L2 L3 R4", "allowed"),
    expectedRow("릴리", "flffl", 5, "L4 R5 L4 L4 R5", "allowed"),
    expectedRow("뤼나", "fnlsk", 5, "L4 R2 R5 L2 R4", "allowed"),
    expectedRow("았싸", "dkTTk", 7, "L3 R4 L5 L5 R4", "allowed"),
    expectedRow("히비킨", "glqlzls", 7, "L5 R5 L1 R5 L1 R5 L2", "allowed"),
    anja,
    expectedRow(
      "앗싸",
      "dktTk",
      6,
      "L3 R4 L5 L5 R4",
      "rejected",
      "same_column_twice",
    ),
    expectedRow(
      "값이",
      "rkqtdl",
      6,
      "L4 R4 L1 L5 L3 R5",
      "rejected",
      "same_hand_three_times",
    ),
    expectedRow(
      "값사",
      "rkqttk",
      6,
      "L4 R4 L1 L5 L5 R4",
      "rejected",
      "same_hand_three_times",
    ),
    expectedRow(
      "광",
      "rhkd",
      4,
      "L4 R2 R4 L3",
      "rejected",
      "syllable_count_out_of_range",
    ),
    expectedRow(
      "히비값",
      "glqlrkqt",
      8,
      "L5 R5 L1 R5 L4 R4 L1 L5",
      "rejected",
      "stroke_count_out_of_range",
    ),
  ]) {
    test(`${row.name} · ${row.strokes}타 → ${row.reason ?? row.verdict}`, (t) => {
      assert.deepEqual(check(workspace(t), row.name), [row]);
    });
  }
});

describe("여러 조건을 위반할 때의 탈락 사유", () => {
  for (const [name, reason] of [
    ["A사키유키", "invalid_hangul"],
    ["사키유키", "syllable_count_out_of_range"],
    ["앗싸키", "stroke_count_out_of_range"],
    ["앉자", "same_column_twice"],
  ] as const) {
    test(`${name} → ${reason}`, (t) => {
      const [result] = check(workspace(t), name);
      assert.equal(result.verdict, "rejected");
      assert.equal(result.reason, reason);
    });
  }
});

const names = [
  "안자",
  "히비키",
  "사키",
  "싸키",
  "안나",
  "사키",
  "유키",
  "히비낀",
];
const batch = [anja, hibiki, saki, ssaki, anna, saki, yuki, hibikkin];
const grouped = {
  recommended: [saki, saki, yuki],
  allowed: [hibiki, ssaki, anna],
  rejected: [anja, hibikkin],
};

function tableLines(text: string) {
  return text
    .trim()
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => line.trim().split(/\s+/));
}

describe("일괄 검사와 그룹 출력", () => {
  test("일반 JSON은 중복을 포함한 모든 행을 입력 순서대로 반환한다", (t) => {
    assert.deepEqual(check(workspace(t), ...names), batch);
  });

  test("분해된 한글을 정규화하고 잘못된 입력도 순서대로 반환한다", (t) => {
    assert.deepEqual(
      check(workspace(t), "유키".normalize("NFD"), "A키", "사키"),
      [
        yuki,
        {
          name: "A키",
          syllables: null,
          keys: null,
          strokes: null,
          columns: null,
          verdict: "rejected",
          reason: "invalid_hangul",
        },
        saki,
      ],
    );
  });

  test("JSON 그룹은 각 후보의 전체 필드와 그룹 내 입력 순서를 유지한다", (t) => {
    assert.deepEqual(
      check(workspace(t), "--group-by-verdict", ...names),
      grouped,
    );
  });

  test("일반 표는 모든 열과 행을 입력 순서대로 출력한다", (t) => {
    const table = output(workspace(t), ["-o", "-", ...names]);
    assert.deepEqual(tableLines(table), [
      ["name", "syllables", "keys", "strokes", "columns", "verdict", "reason"],
      ...batch.map((row) => [
        ...measurementCells(row),
        row.verdict,
        row.reason ?? "-",
      ]),
    ]);
  });

  test("그룹 표에 세 그룹의 제목, 개수, 열과 모든 행이 있다", (t) => {
    const table = output(workspace(t), [
      "--group-by-verdict",
      "-o",
      "-",
      ...names,
    ]);
    const header = ["name", "syllables", "keys", "strokes", "columns"];
    assert.deepEqual(tableLines(table), [
      ["recommended", "(3)"],
      header,
      ...grouped.recommended.map(measurementCells),
      ["allowed", "(3)"],
      header,
      ...grouped.allowed.map(measurementCells),
      ["rejected", "(2)"],
      [...header, "reason"],
      ...grouped.rejected.map((row) => [...measurementCells(row), row.reason]),
    ]);
  });

  test("빈 그룹은 JSON에서 빈 배열로 유지하고 표에서는 생략한다", (t) => {
    const cwd = workspace(t);
    const args = ["--group-by-verdict", "안자", "사키"];
    assert.deepEqual(check(cwd, ...args), {
      recommended: [saki],
      allowed: [],
      rejected: [anja],
    });
    assert.doesNotMatch(output(cwd, [...args, "-o", "-"]), /allowed/);
  });
});

function measurementCells(row: ReturnType<typeof expectedRow>) {
  return [
    row.name,
    String(row.syllables),
    row.keys,
    String(row.strokes),
    ...row.columns,
  ];
}

describe("CLI 출력 경로와 오류 처리", () => {
  test("이름을 바꾼 스킬은 실행 위치에 새 이름으로 JSON을 저장한다", (t) => {
    const cwd = workspace(t);
    const scripts = join(cwd, "renamed-skill", "scripts");
    mkdirSync(scripts, { recursive: true });
    const copy = join(scripts, "check-name.ts");
    copyFileSync(cli, copy);
    assert.equal(output(cwd, ["사키"], copy), "");
    assert.deepEqual(readdirSync(join(cwd, ".tmp")), ["renamed-skill.json"]);
    assert.deepEqual(
      JSON.parse(readFileSync(join(cwd, ".tmp/renamed-skill.json"), "utf8")),
      [saki],
    );
  });

  test("기본 JSON 경로를 만들고 상대·절대 경로로 덮어쓴다", (t) => {
    const cwd = workspace(t);
    const path = ".tmp/mols-bot-naming.json";
    const absolute = join(cwd, path);
    assert.equal(output(cwd, names), "");
    assert.deepEqual(JSON.parse(readFileSync(absolute, "utf8")), batch);
    assert.equal(output(cwd, ["--output", `./${path}`, "안나"]), "");
    assert.deepEqual(JSON.parse(readFileSync(absolute, "utf8")), [anna]);
    assert.equal(
      output(cwd, ["-o", absolute, "--group-by-verdict", ...names]),
      "",
    );
    assert.deepEqual(JSON.parse(readFileSync(absolute, "utf8")), grouped);
  });

  test("상위 폴더를 만들고 --json이 파일 확장자보다 우선한다", (t) => {
    const cwd = workspace(t);
    const path = "결과 폴더/이름 목록.txt";
    const file = join(cwd, path);
    assert.equal(output(cwd, ["사키", "안나", "-o", path]), "");
    assert.deepEqual(tableLines(readFileSync(file, "utf8")), [
      ["name", "syllables", "keys", "strokes", "columns", "verdict", "reason"],
      [...measurementCells(saki), "recommended", "-"],
      [...measurementCells(anna), "allowed", "-"],
    ]);
    assert.equal(output(cwd, ["--json", "-o", path, "안나"]), "");
    assert.deepEqual(JSON.parse(readFileSync(file, "utf8")), [anna]);
  });

  test("출력 대상이 디렉터리면 실패하고 오류를 보고한다", (t) => {
    const cwd = workspace(t);
    const result = run(cwd, ["사키", "-o", cwd]);
    assert.ifError(result.error);
    assert.equal(result.status, 1);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, /EISDIR|EPERM|EACCES/);
  });

  for (const [args, error] of [
    [[], /Usage:/],
    [["--unknown", "사키"], /--unknown/],
    [["사키", "-o"], /--output|-o/],
  ] as const) {
    test(`인수 오류를 표준 오류로 알린다 · ${args.join(" ") || "인수 없음"}`, (t) => {
      const result = run(workspace(t), [...args]);
      assert.ifError(result.error);
      assert.equal(result.status, 1);
      assert.equal(result.stdout, "");
      assert.match(result.stderr, error);
    });
  }
});
