"""Keep temporary Git repositories independent of the invoking Git hook."""

from __future__ import annotations

import subprocess
import sys
from collections.abc import Iterator
from pathlib import Path

import pytest


def pytest_configure() -> None:
    repository_root = Path(__file__).resolve().parents[1]
    test_skills_root = Path(__file__).parent / "skills"
    if not test_skills_root.is_dir():
        return

    source_script_dirs: dict[str, list[Path]] = {}

    for skill_file in (repository_root / "src").rglob("SKILL.md"):
        scripts_dir = skill_file.parent / "scripts"
        if scripts_dir.is_dir():
            source_script_dirs.setdefault(skill_file.parent.name, []).append(
                scripts_dir
            )

    for test_skill in test_skills_root.iterdir():
        if not test_skill.is_dir():
            continue

        matches = source_script_dirs.get(test_skill.name, [])
        if len(matches) > 1:
            raise pytest.UsageError(
                f"Multiple source script directories match {test_skill}: {matches}"
            )
        if matches:
            script_path = str(matches[0])
            if script_path not in sys.path:
                sys.path.insert(0, script_path)


@pytest.fixture(scope="session", autouse=True)
def isolate_git_hook_environment() -> Iterator[None]:
    result = subprocess.run(
        ["git", "rev-parse", "--local-env-vars"],
        check=True,
        capture_output=True,
        text=True,
    )
    with pytest.MonkeyPatch.context() as environment:
        for name in result.stdout.splitlines():
            environment.delenv(name, raising=False)
        yield
