#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";

const LIMITS = {
  min: 16,
  warn: 512,
  max: 1024,
} as const;

const NON_PRINTABLE_ASCII_RE = /[^ -~]/;
const CJK_RE =
  /[\p{Script=Hangul}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u3000-\u303F\u30FC\uFF01-\uFF60\uFFE0-\uFFE6]/u;

let segmenter: Intl.Segmenter | undefined;

export type Level = "OK" | "WARN" | "ERROR";

export function countChars(text: string): number {
  if (!NON_PRINTABLE_ASCII_RE.test(text)) {
    return text.length;
  }

  segmenter ??= new Intl.Segmenter("und", { granularity: "grapheme" });
  let total = 0;

  for (const { segment } of segmenter.segment(text)) {
    total += CJK_RE.test(segment) ? 2 : 1;
  }

  return total;
}

export function evaluateLevel(count: number): Level {
  if (count < LIMITS.min || count > LIMITS.max) {
    return "ERROR";
  }
  return count > LIMITS.warn ? "WARN" : "OK";
}

function printUsage(): void {
  console.log(
    "Usage: count-chars.ts [-n|--number] [--] <text...>\n" +
      "       printf 'text' | count-chars.ts [-n|--number]",
  );
}

function main(): void {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      help: { type: "boolean", short: "h", default: false },
      number: { type: "boolean", short: "n", default: false },
    },
  });

  if (values.help) {
    printUsage();
    return;
  }

  let input: string;
  if (positionals.length > 0) {
    input = positionals.join(" ");
  } else if (!process.stdin.isTTY) {
    input = readFileSync(0, "utf8").replace(/\r?\n$/, "");
  } else {
    printUsage();
    process.exitCode = 1;
    return;
  }

  const count = countChars(input);

  if (values.number) {
    console.log(String(count));
    return;
  }

  const level = evaluateLevel(count);
  const line = `[${level}] ${count}`;

  if (level === "ERROR") {
    console.error(line);
    process.exitCode = 1;
  } else if (level === "WARN") {
    console.warn(line);
  } else {
    console.log(line);
  }
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 2;
}
