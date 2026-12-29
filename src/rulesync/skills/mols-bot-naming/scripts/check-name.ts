#!/usr/bin/env node

import { mkdirSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join } from "node:path";
import { parseArgs } from "node:util";

const skillName = basename(dirname(import.meta.dirname));
const defaultOutput = join(".tmp", `${skillName}.json`);
const syllableCount = { min: 2, max: 3, preferred: 2 };
const strokeCount = { min: 4, max: 7, preferred: 4 };

const keyboardLayout = [
  ["L1", "QAZ"],
  ["L2", "WSX"],
  ["L3", "EDC"],
  ["L4", "RFV"],
  ["L5", "TG"],
  ["R1", "B"],
  ["R2", "YHN"],
  ["R3", "UJM"],
  ["R4", "IK"],
  ["R5", "OLP"],
] as const;

type KeyboardColumn = (typeof keyboardLayout)[number][0];

const columnByKey = new Map<string, KeyboardColumn>();
for (const [column, keys] of keyboardLayout) {
  for (const key of keys) columnByKey.set(key, column);
}

type RejectionReason =
  | "invalid_hangul"
  | "syllable_count_out_of_range"
  | "stroke_count_out_of_range"
  | "same_column_twice"
  | "same_hand_three_times";

type NameCheck = {
  name: string;
  syllables: number | null;
  keys: string | null;
  strokes: number | null;
  columns: KeyboardColumn[] | null;
  verdict: "recommended" | "allowed" | "rejected";
  reason: RejectionReason | null;
};

const firstHangulSyllable = "가".charCodeAt(0);
const initialConsonants = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const medialVowels = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
const finalConsonants = [
  "",
  ..."ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ",
];
const syllablesPerInitial = medialVowels.length * finalConsonants.length;

const dubeolsikKeys: Record<string, string> = {
  ㄱ: "r",
  ㄲ: "R",
  ㄴ: "s",
  ㄷ: "e",
  ㄸ: "E",
  ㄹ: "f",
  ㅁ: "a",
  ㅂ: "q",
  ㅃ: "Q",
  ㅅ: "t",
  ㅆ: "T",
  ㅇ: "d",
  ㅈ: "w",
  ㅉ: "W",
  ㅊ: "c",
  ㅋ: "z",
  ㅌ: "x",
  ㅍ: "v",
  ㅎ: "g",

  ㅏ: "k",
  ㅐ: "o",
  ㅑ: "i",
  ㅒ: "O",
  ㅓ: "j",
  ㅔ: "p",
  ㅕ: "u",
  ㅖ: "P",
  ㅗ: "h",
  ㅘ: "hk",
  ㅙ: "ho",
  ㅚ: "hl",
  ㅛ: "y",
  ㅜ: "n",
  ㅝ: "nj",
  ㅞ: "np",
  ㅟ: "nl",
  ㅠ: "b",
  ㅡ: "m",
  ㅢ: "ml",
  ㅣ: "l",

  ㄳ: "rt",
  ㄵ: "sw",
  ㄶ: "sg",
  ㄺ: "fr",
  ㄻ: "fa",
  ㄼ: "fq",
  ㄽ: "ft",
  ㄾ: "fx",
  ㄿ: "fv",
  ㅀ: "fg",
  ㅄ: "qt",
};

function decomposeSyllable(syllable: string): string {
  const offset = syllable.charCodeAt(0) - firstHangulSyllable;
  const initial = Math.floor(offset / syllablesPerInitial);
  const medial = Math.floor(
    (offset % syllablesPerInitial) / finalConsonants.length,
  );
  const final = offset % finalConsonants.length;
  return (
    initialConsonants[initial] + medialVowels[medial] + finalConsonants[final]
  );
}

function toDubeolsikKeys(name: string): string {
  const jamo = Array.from(name, decomposeSyllable).join("");
  return Array.from(jamo, (letter) => dubeolsikKeys[letter]).join("");
}

function typingColumns(keys: string): KeyboardColumn[] {
  return Array.from(keys.toUpperCase(), (key) => {
    const column = columnByKey.get(key);
    if (!column) throw new Error(`Unmapped key: ${key}`);
    return column;
  });
}

function rejectionReason(
  syllables: number,
  strokes: number,
  keys: string,
  columns: KeyboardColumn[],
): RejectionReason | null {
  if (syllables < syllableCount.min || syllables > syllableCount.max) {
    return "syllable_count_out_of_range";
  }
  if (strokes < strokeCount.min || strokes > strokeCount.max) {
    return "stroke_count_out_of_range";
  }
  for (let i = 1; i < columns.length; i++) {
    const sameColumn = columns[i] === columns[i - 1];
    const repeatedKey = keys[i] === keys[i - 1];
    if (sameColumn && !repeatedKey) return "same_column_twice";
  }
  const hands = columns.map((column) => column[0]).join("");
  if (/LLL|RRR/.test(hands)) {
    return "same_hand_three_times";
  }
  return null;
}

function checkName(input: string): NameCheck {
  const name = input.normalize("NFC");
  if (!/^[가-힣]+$/.test(name)) {
    return {
      name,
      syllables: null,
      keys: null,
      strokes: null,
      columns: null,
      verdict: "rejected",
      reason: "invalid_hangul",
    };
  }

  const syllables = name.length;
  const keys = toDubeolsikKeys(name);
  const shiftPresses = keys.match(/[A-Z]/g)?.length ?? 0;
  const strokes = keys.length + shiftPresses;
  const columns = typingColumns(keys);
  const measurements = { name, syllables, keys, strokes, columns };
  const reason = rejectionReason(syllables, strokes, keys, columns);
  if (reason) {
    return { ...measurements, verdict: "rejected", reason };
  }

  const preferred =
    syllables === syllableCount.preferred && strokes === strokeCount.preferred;
  return {
    ...measurements,
    verdict: preferred ? "recommended" : "allowed",
    reason: null,
  };
}

type VerdictGroups = Record<NameCheck["verdict"], NameCheck[]>;

function groupByVerdict(results: NameCheck[]): VerdictGroups {
  const groups: VerdictGroups = { recommended: [], allowed: [], rejected: [] };
  for (const result of results) {
    groups[result.verdict].push(result);
  }
  return groups;
}

const allColumns: (keyof NameCheck)[] = [
  "name",
  "syllables",
  "keys",
  "strokes",
  "columns",
  "verdict",
  "reason",
];

function tableCell(result: NameCheck, column: keyof NameCheck): string {
  if (column === "name" && result.reason === "invalid_hangul") {
    return JSON.stringify(result.name);
  }
  if (column === "columns") return result.columns?.join(" ") ?? "-";
  return String(result[column] ?? "-");
}

function displayWidth(text: string): number {
  return text.replace(/[가-힣]/g, "  ").length;
}

function formatTable(results: NameCheck[], columns = allColumns): string {
  const rows = [
    columns,
    ...results.map((result) =>
      columns.map((column) => tableCell(result, column)),
    ),
  ];
  const widths = columns.map(displayWidth);
  for (const row of rows) {
    row.forEach((cell, column) => {
      widths[column] = Math.max(widths[column], displayWidth(cell));
    });
  }

  function padCell(cell: string, column: number): string {
    return cell + " ".repeat(widths[column] - displayWidth(cell));
  }

  return rows.map((row) => row.map(padCell).join("  ").trimEnd()).join("\n");
}

function formatGroupedTable(groups: VerdictGroups): string {
  const sections: string[] = [];
  for (const [verdict, results] of Object.entries(groups)) {
    if (!results.length) continue;
    const columns = allColumns.filter(
      (column) =>
        column !== "verdict" && (column !== "reason" || verdict === "rejected"),
    );
    const heading = `${verdict} (${results.length})`;
    sections.push(`${heading}\n${formatTable(results, columns)}`);
  }
  return sections.join("\n\n");
}

function formatResults(
  results: NameCheck[] | VerdictGroups,
  asJson: boolean,
): string {
  if (asJson) return JSON.stringify(results);
  return Array.isArray(results)
    ? formatTable(results)
    : formatGroupedTable(results);
}

function writeResults(output: string, text: string): void {
  if (output === "-") {
    console.log(text);
    return;
  }
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, `${text}\n`, "utf8");
}

function main(): void {
  const { values, positionals: names } = parseArgs({
    allowPositionals: true,
    options: {
      "group-by-verdict": { type: "boolean" },
      json: { type: "boolean" },
      output: { type: "string", short: "o", default: defaultOutput },
    },
  });
  if (!names.length || values.output === "") {
    throw new Error(
      "Usage: check-name.ts [--group-by-verdict] [--json] [-o <path> | --output <path>] [--] <Hangul name> ...",
    );
  }

  const checks = names.map(checkName);
  const results = values["group-by-verdict"] ? groupByVerdict(checks) : checks;
  const useJson =
    values.json || extname(values.output).toLowerCase() === ".json";
  writeResults(values.output, formatResults(results, useJson));
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
