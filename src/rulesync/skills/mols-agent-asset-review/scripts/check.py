#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.12"
# dependencies = ["pyyaml>=6.0"]
# ///
"""Read-only mechanical checker for agent assets (Skills, Rules, Subagents)."""

from __future__ import annotations

import argparse
import json
import re
import sys
from collections.abc import Iterator
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Literal, TypeGuard

import yaml

AssetKind = Literal["auto", "skill", "rule", "subagent", "generic"]
Priority = Literal["P1", "P2", "P3", "P4"]

EMOJI: dict[Priority, str] = {"P1": "🔴", "P2": "🟠", "P3": "🟡", "P4": "🔵"}
KEBAB_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
LINK_RE = re.compile(r"!?\[[^\]]*\]\((?P<dest>[^)\n]+)\)")
CODE_RE = re.compile(r"`+[^`]*`+")
FENCE_RE = re.compile(r"^\s*(`{3,}|~{3,})")
ABBREV_RE = re.compile(r"\b(?:e\.g|i\.e|etc|vs|cf|approx)\.$", re.IGNORECASE)
EXTERNAL_PREFIXES = ("http://", "https://", "mailto:", "tel:", "data:", "#")


@dataclass(frozen=True, slots=True)
class Finding:
    priority: Priority
    check: str
    path: str
    line: int | None
    message: str


@dataclass(frozen=True, slots=True)
class Document:
    frontmatter: dict[str, object] | None
    key_lines: dict[str, int]
    body: str | None
    body_line: int
    error: str | None = None

    def line_of(self, key: str | None) -> int:
        return self.key_lines.get(key, 1) if key else 1


def is_nonempty_str(value: object) -> TypeGuard[str]:
    return isinstance(value, str) and bool(value.strip())


def is_str_list(value: object) -> bool:
    return isinstance(value, list) and all(is_nonempty_str(item) for item in value)


def is_ignored_name(name: str) -> bool:
    return name.startswith(".") or name == "__pycache__"


def parse_document(content: str) -> Document:
    lines = content.splitlines()
    if not lines or lines[0].strip() != "---":
        return Document(None, {}, content, 1)

    end = next((i for i in range(1, len(lines)) if lines[i].strip() == "---"), None)
    if end is None:
        err = "Unclosed YAML frontmatter delimiter '---'."
        return Document(None, {}, None, 1, err)

    fm_lines = lines[1:end]
    body = "\n".join(lines[end + 1 :])
    body_line = end + 2
    key_lines = {
        line.split(":", 1)[0].strip(): idx + 2
        for idx, line in enumerate(fm_lines)
        if line and not line.startswith((" ", "\t", "#")) and ":" in line
    }
    try:
        parsed = yaml.safe_load("\n".join(fm_lines))
    except yaml.YAMLError as exc:
        return Document(None, key_lines, body, body_line, f"YAML error: {exc}")

    if parsed is None:
        return Document({}, key_lines, body, body_line)
    if not isinstance(parsed, dict):
        err = f"Frontmatter must be a mapping, got {type(parsed).__name__}."
        return Document(None, key_lines, body, body_line, err)
    return Document({str(k): v for k, v in parsed.items()}, key_lines, body, body_line)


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


def parse_link_target(raw_dest: str) -> str | None:
    dest = raw_dest.strip()
    if not dest:
        return None
    if dest.startswith("<") and ">" in dest:
        dest = dest[1 : dest.index(">")].strip()
    else:
        dest = dest.split(maxsplit=1)[0]
    if not dest or dest.startswith(EXTERNAL_PREFIXES):
        return None
    return dest.split("#", 1)[0].split("?", 1)[0].strip() or None


def iter_local_links(content: str) -> Iterator[tuple[int, str, str]]:
    fence: tuple[str, int] | None = None
    for lineno, line in enumerate(content.splitlines(), start=1):
        if m := FENCE_RE.match(line):
            mark = m.group(1)
            if fence is None:
                fence = (mark[0], len(mark))
                continue
            if (
                mark[0] == fence[0]
                and len(mark) >= fence[1]
                and not line[m.end() :].strip()
            ):
                fence = None
                continue
        if fence is not None:
            continue
        for m in LINK_RE.finditer(CODE_RE.sub("", line)):
            raw = m.group("dest").strip()
            if target := parse_link_target(raw):
                yield lineno, raw, target


def infer_kind(path: Path, fm: dict[str, object] | None) -> AssetKind:
    if path.name == "SKILL.md":
        return "skill"
    parts = {p.lower() for p in path.parts}
    if "subagents" in parts or "agents" in parts:
        return "subagent"
    if (
        "rules" in parts
        or path.name in {"AGENTS.md", "CLAUDE.md"}
        or path.name.endswith(".instructions.md")
    ):
        return "rule"
    if fm:
        if any(k in fm for k in ("globs", "paths", "applyTo", "root")):
            return "rule"
        if "name" in fm and "description" in fm:
            return "subagent"
    return "generic"


def check_frontmatter(
    path: Path, kind: AssetKind, doc: Document, max_first: int
) -> Iterator[Finding]:
    def issue(prio: Priority, check: str, msg: str, key: str | None = None) -> Finding:
        return Finding(prio, check, str(path), doc.line_of(key), msg)

    if doc.error:
        yield issue("P1", "frontmatter", doc.error)
        return
    fm = doc.frontmatter
    if fm is None:
        if kind in {"skill", "subagent"}:
            yield issue("P1", "frontmatter", f"Missing frontmatter in {kind}.")
        return

    if kind in {"skill", "subagent"}:
        name = fm.get("name")
        if not is_nonempty_str(name):
            msg = "Required 'name' must be a non-empty string."
            yield issue("P1", "frontmatter", msg, "name")
        elif kind == "skill":
            if not KEBAB_RE.match(name):
                yield issue("P2", "frontmatter", f"Non-kebab 'name': {name!r}.", "name")
            dir_name = path.resolve().parent.name
            if name != dir_name:
                msg = f"Skill 'name' ({name!r}) != directory ({dir_name!r})."
                yield issue("P1", "layout", msg, "name")

    desc = fm.get("description")
    if desc is None or (isinstance(desc, str) and not desc.strip()):
        if kind in {"skill", "subagent"}:
            msg = "Required 'description' must be a non-empty string."
            yield issue("P1", "frontmatter", msg, "description")
    elif not isinstance(desc, str):
        msg = f"'description' must be string, got {type(desc).__name__}."
        yield issue("P1", "frontmatter", msg, "description")
    elif len(first := first_sentence(desc)) > max_first:
        msg = f"First sentence is {len(first)} chars (limit {max_first})."
        yield issue("P2", "length", msg, "description")

    if "targets" in fm and not is_str_list(fm["targets"]):
        msg = "'targets' must be a list of strings."
        yield issue("P1", "frontmatter", msg, "targets")

    if kind == "rule":
        for key in ("globs", "paths"):
            if key in fm and not (is_nonempty_str(fm[key]) or is_str_list(fm[key])):
                msg = f"'{key}' must be string or list of strings."
                yield issue("P1", "frontmatter", msg, key)
        if "root" in fm and not isinstance(fm["root"], bool):
            yield issue("P1", "frontmatter", "'root' must be boolean.", "root")


def check_links(path: Path, content: str, skill_root: Path | None) -> Iterator[Finding]:
    root = skill_root.resolve() if skill_root else None
    for lineno, raw_dest, target in iter_local_links(content):
        if target.startswith("/"):
            if root:
                msg = f"Root-relative link {raw_dest!r} breaks Skill portability."
                yield Finding("P2", "links", str(path), lineno, msg)
            continue

        resolved = (path.parent / target).resolve()
        if root and not resolved.is_relative_to(root):
            msg = f"Link {raw_dest!r} escapes Skill root ({root.name})."
            yield Finding("P1", "links", str(path), lineno, msg)
            continue
        if not resolved.exists():
            yield Finding(
                "P1", "links", str(path), lineno, f"Broken link: {raw_dest!r}."
            )


def check_file(
    path: Path,
    kind: AssetKind | None,
    skill_root: Path | None,
    max_first: int,
) -> list[Finding]:
    try:
        content = path.read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError) as exc:
        return [Finding("P1", "io", str(path), None, f"Failed to read file: {exc}")]

    doc = parse_document(content)
    findings: list[Finding] = []
    if doc.body is not None and not doc.body.strip():
        findings.append(
            Finding("P2", "length", str(path), doc.body_line, "Body is empty.")
        )
    if kind is not None:
        resolved_kind = infer_kind(path, doc.frontmatter) if kind == "auto" else kind
        findings.extend(check_frontmatter(path, resolved_kind, doc, max_first))
    findings.extend(check_links(path, content, skill_root))
    return findings


def scan_skill_dir(skill_dir: Path, max_first: int) -> tuple[int, list[Finding]]:
    checked = 0
    findings: list[Finding] = []
    entry = skill_dir / "SKILL.md"
    if entry.is_file():
        findings.extend(check_file(entry, "skill", skill_dir, max_first))
        checked += 1
    else:
        msg = "Missing root SKILL.md."
        findings.append(Finding("P1", "layout", str(skill_dir), None, msg))

    for path in sorted(skill_dir.rglob("*")):
        if not path.is_file() or path == entry:
            continue
        if any(is_ignored_name(p) for p in path.relative_to(skill_dir).parts):
            continue
        if path.name == "SKILL.md":
            msg = "Nested SKILL.md risks host misdiscovery."
            findings.append(Finding("P1", "layout", str(path), 1, msg))
        if path.name.endswith(".agent.md"):
            msg = "Embedded '.agent.md' is non-standard."
            findings.append(Finding("P2", "layout", str(path), 1, msg))
        if path.suffix.lower() == ".md":
            findings.extend(check_file(path, None, skill_dir, max_first))
            checked += 1
    return checked, findings


def scan_target(
    target: Path, kind: AssetKind, max_first: int
) -> tuple[int, list[Finding]]:
    if target.is_file():
        skill_root = target.parent if target.name == "SKILL.md" else None
        return 1, check_file(target, kind, skill_root, max_first)
    if kind == "skill" or (target / "SKILL.md").is_file():
        return scan_skill_dir(target, max_first)

    checked = 0
    findings: list[Finding] = []
    for child in sorted(target.iterdir()):
        if is_ignored_name(child.name):
            continue
        if child.is_dir():
            n, sub = scan_target(child, kind, max_first)
            checked += n
            findings.extend(sub)
        elif child.is_file() and child.suffix.lower() == ".md":
            findings.extend(check_file(child, kind, None, max_first))
            checked += 1
    return checked, findings


def format_report(
    checked: int, findings: list[Finding], fmt: Literal["text", "json"]
) -> str:
    if fmt == "json":
        payload = {
            "checked_files": checked,
            "findings": [
                {
                    "id": f"F{i}",
                    "type": "Confirmed",
                    "emoji": EMOJI[f.priority],
                    **asdict(f),
                }
                for i, f in enumerate(findings, start=1)
            ],
        }
        return json.dumps(payload, ensure_ascii=False, indent=2)

    lines = [f"Checked: {checked} | Confirmed findings: {len(findings)}"]
    for i, f in enumerate(findings, start=1):
        loc = f"{f.path}:{f.line}" if f.line is not None else f.path
        lines.append(
            f"F{i} | {EMOJI[f.priority]} {f.priority} | Confirmed | "
            f"[{f.check}] {loc} — {f.message}"
        )
    return "\n".join(lines)


def parse_args(argv: list[str] | None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Read-only agent-asset checker.")
    parser.add_argument("targets", nargs="+", help="Asset file(s) or directory(ies).")
    parser.add_argument(
        "--kind",
        choices=("auto", "skill", "rule", "subagent", "generic"),
        default="auto",
    )
    parser.add_argument("--max-first-sentence", type=int, default=100)
    parser.add_argument("--format", choices=("text", "json"), default="text")
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    paths = [Path(t) for t in args.targets]
    if missing := [str(p) for p in paths if not p.exists()]:
        print(f"Error: not found: {', '.join(missing)}", file=sys.stderr)
        return 2

    checked = 0
    findings: list[Finding] = []
    for path in paths:
        n, sub = scan_target(path, args.kind, args.max_first_sentence)
        checked += n
        findings.extend(sub)

    print(format_report(checked, findings, args.format))
    return 1 if findings else 0


if __name__ == "__main__":
    raise SystemExit(main())
