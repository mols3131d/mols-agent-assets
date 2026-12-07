#!/usr/bin/env python3
# /// script
# requires-python = ">=3.12"
# dependencies = ["pyyaml>=6.0"]
# ///
"""Optional read-only checker for mols-agent-asset personal conventions."""

from __future__ import annotations

import argparse
import glob
import json
import re
import sys
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Literal

import yaml

Severity = Literal["error", "warning"]

ABBREV_RE = re.compile(r"\b(?:e\.g|i\.e|etc|vs|cf|approx)\.$", re.IGNORECASE)


@dataclass(frozen=True, slots=True)
class Finding:
    severity: Severity
    check: str
    path: str
    line: int | None
    message: str


def expand_targets(patterns: list[str]) -> tuple[list[Path], list[str]]:
    files: list[Path] = []
    unmatched: list[str] = []
    seen: set[Path] = set()

    for pattern in patterns:
        if glob.has_magic(pattern):
            matches = [
                Path(p)
                for p in sorted(glob.glob(pattern, recursive=True))
                if Path(p).is_file() and "__pycache__" not in Path(p).parts
            ]
        else:
            path = Path(pattern)
            matches = [path] if path.is_file() else []

        if not matches:
            unmatched.append(pattern)
            continue
        for match in matches:
            resolved = match.resolve()
            if resolved not in seen:
                seen.add(resolved)
                files.append(match)
    return files, unmatched


def parse_frontmatter(
    content: str,
) -> tuple[dict[str, object] | None, dict[str, int], str | None]:
    lines = content.splitlines()
    if not lines or lines[0].strip() != "---":
        return None, {}, None

    end = next((i for i in range(1, len(lines)) if lines[i].strip() == "---"), None)
    if end is None:
        return None, {}, "Unclosed YAML frontmatter delimiter '---'."

    fm_lines = lines[1:end]
    key_lines = {
        line.split(":", 1)[0].strip(): idx + 2
        for idx, line in enumerate(fm_lines)
        if line and not line.startswith((" ", "\t", "#")) and ":" in line
    }
    try:
        parsed = yaml.safe_load("\n".join(fm_lines))
    except yaml.YAMLError as exc:
        return None, key_lines, f"YAML error: {exc}"

    if not isinstance(parsed, dict):
        return None, key_lines, None
    return {str(k): v for k, v in parsed.items()}, key_lines, None


def first_sentence(text: str) -> str:
    norm = " ".join(text.split())
    for idx, ch in enumerate(norm):
        if ch not in ".!?":
            continue
        if idx + 1 < len(norm) and not norm[idx + 1].isspace():
            continue
        cand = norm[: idx + 1]
        if ch == "." and ABBREV_RE.search(cand):
            continue
        return cand
    return norm


def check_file(path: Path, max_first: int) -> list[Finding]:
    try:
        content = path.read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError) as exc:
        return [Finding("error", "io", str(path), None, f"Failed to read file: {exc}")]

    fm, key_lines, err = parse_frontmatter(content)
    if err:
        return [Finding("error", "frontmatter", str(path), 1, err)]
    if fm is None or max_first <= 0:
        return []

    desc = fm.get("description")
    if isinstance(desc, str) and desc.strip():
        first = first_sentence(desc)
        if len(first) > max_first:
            line = key_lines.get("description", 1)
            msg = f"First sentence is {len(first)} chars (limit {max_first})."
            return [Finding("warning", "first-sentence", str(path), line, msg)]
    return []


def format_report(
    checked: int, findings: list[Finding], fmt: Literal["text", "json"]
) -> str:
    if fmt == "json":
        payload = {
            "checked_files": checked,
            "findings": [asdict(f) for f in findings],
        }
        return json.dumps(payload, ensure_ascii=False, indent=2)

    lines = [f"Checked: {checked} | Findings: {len(findings)}"]
    for f in findings:
        loc = f"{f.path}:{f.line}" if f.line is not None else f.path
        lines.append(f"{loc}: {f.severity} [{f.check}] {f.message}")
    return "\n".join(lines)


def parse_args(argv: list[str] | None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Optional read-only checker for mols-agent-asset conventions."
    )
    parser.add_argument(
        "targets",
        nargs="+",
        help="Asset file path(s) or glob pattern(s), e.g. 'skills/**/SKILL.md'.",
    )
    parser.add_argument(
        "--max-first-sentence",
        type=int,
        default=100,
        help="Max chars in frontmatter description first sentence (0 disables).",
    )
    parser.add_argument(
        "--format",
        choices=("text", "json"),
        default="text",
        help="Output format (text or json).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    files, unmatched = expand_targets(args.targets)
    if unmatched:
        print(
            f"Error: not a file or no glob match: {', '.join(unmatched)}",
            file=sys.stderr,
        )
        return 2

    findings = [f for path in files for f in check_file(path, args.max_first_sentence)]
    print(format_report(len(files), findings, args.format))
    return 1 if findings else 0


if __name__ == "__main__":
    raise SystemExit(main())
