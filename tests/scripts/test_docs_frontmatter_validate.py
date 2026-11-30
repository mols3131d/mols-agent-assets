from __future__ import annotations

import pytest

from scripts.docs_frontmatter_validate import validate_docs_frontmatter


def _write(path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")


def test_validate_docs_frontmatter_uses_document_scope_and_role_exclusions(tmp_path) -> None:
    _write(tmp_path / "docs/guide.md", "---\ndescription: Guide\n---\n# Guide\n")
    _write(
        tmp_path / "docs/titled.md",
        "---\ntitle: Titled\ndescription: Guide\n---\n# Guide\n",
    )

    for relative in (
        "docs/baseline/legacy.md",
        "docs/guides/baseline/snapshots/legacy.md",
        "catalog/example.md",
        "docs/AGENTS.md",
        "docs/SKILL.md",
        "docs/DIRECTIVE.md",
        "docs/example.agent.md",
        "docs/example.instructions.md",
        "docs/example.prompt.md",
        "docs/__index__.md",
    ):
        _write(tmp_path / relative, "# Not a general document\n")

    assert validate_docs_frontmatter(tmp_path) == []


def test_validate_docs_frontmatter_rejects_required_and_optional_type_errors(tmp_path) -> None:
    _write(tmp_path / "docs/.hidden.md", "# Missing frontmatter\n")
    _write(tmp_path / "docs/missing.md", "---\ntitle: Valid\n---\n")
    _write(
        tmp_path / "docs/description-type.md",
        "---\ndescription: [not, a, string]\n---\n",
    )
    _write(
        tmp_path / "docs/title-type.md",
        "---\ntitle: [not, a, string]\ndescription: Valid\n---\n",
    )

    assert validate_docs_frontmatter(tmp_path) == [
        "docs/.hidden.md",
        "docs/description-type.md",
        "docs/missing.md",
        "docs/title-type.md",
    ]


def test_validate_docs_frontmatter_fails_closed_when_docs_missing(tmp_path) -> None:
    with pytest.raises(NotADirectoryError):
        validate_docs_frontmatter(tmp_path)
