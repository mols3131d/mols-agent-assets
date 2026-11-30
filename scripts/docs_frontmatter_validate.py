#!/usr/bin/env python3
"""Validate the repository documentation frontmatter contract."""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VALIDATOR_DIR = ROOT / "src/rulesync/.rulesync/skills/mols-markdown-maintenance/scripts"
sys.path.insert(0, str(VALIDATOR_DIR))

from validate_frontmatter import validate_frontmatter  # noqa: E402

DOC_SCHEMA = {
    "title": {"type": str, "required": False},
    "description": {"type": str, "required": True},
}
ROLE_EXCLUDED_NAMES = {"AGENTS.md", "DIRECTIVE.md", "SKILL.md"}
ROLE_EXCLUDED_SUFFIXES = (".agent.md", ".instructions.md", ".prompt.md")


def _is_document(relative: Path) -> bool:
    name = relative.name
    return (
        "baseline" not in relative.parts[:-1]
        and name not in ROLE_EXCLUDED_NAMES
        and not name.endswith(ROLE_EXCLUDED_SUFFIXES)
        and not (name.startswith("__") and name.endswith("__.md"))
    )


def validate_docs_frontmatter(root: Path = ROOT) -> list[str]:
    """Return repository-relative paths whose documentation frontmatter is invalid."""
    directory = root / "docs"
    if not directory.is_dir():
        raise NotADirectoryError(directory)

    return [
        path.relative_to(root).as_posix()
        for path in sorted(directory.rglob("*.md"))
        if _is_document(path.relative_to(directory))
        and not validate_frontmatter(path, schema=DOC_SCHEMA)
    ]


def main() -> int:
    try:
        failures = validate_docs_frontmatter()
    except (OSError, ValueError) as exc:
        print(str(exc), file=sys.stderr)
        return 2

    if failures:
        for path in failures:
            print(f"FAIL {path}", file=sys.stderr)
        return 1

    print("PASS documentation frontmatter")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
