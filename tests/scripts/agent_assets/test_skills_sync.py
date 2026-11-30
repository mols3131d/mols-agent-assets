import json
from pathlib import Path

import pytest

from scripts.agent_assets import skills_sync as sync


@pytest.fixture
def native_adapter(monkeypatch):
    monkeypatch.setattr(
        sync,
        "NATIVE_ADAPTERS",
        {
            "example/skill-pack": sync.NativeAdapter(
                name="skill-pack",
                supported_skills=frozenset({"example-skill"}),
                install_script="install.sh",
                windows_install_args=("--copy",),
            ),
        },
    )


def locked_skill(
    *,
    name: str = "example-skill",
    source: str = "example/skill-pack",
    ref: str = "v1.2.3",
    source_type: str = "github",
) -> sync.LockedSkill:
    return sync.LockedSkill(
        name=name,
        source=source,
        ref=ref,
        source_type=source_type,
    )


def test_normalize_github_source_accepts_shorthand_and_url():
    assert sync.normalize_github_source("example/skill-pack") == "example/skill-pack"
    assert (
        sync.normalize_github_source("https://github.com/example/skill-pack.git")
        == "example/skill-pack"
    )


def test_normalize_github_source_rejects_non_public_repo_source():
    with pytest.raises(sync.SkillSyncError, match="public GitHub owner/repo"):
        sync.normalize_github_source("https://ghe.example.com/owner/repo")


def test_build_sync_plan_uses_locked_source_and_ref(native_adapter):
    plans = sync.build_sync_plans([locked_skill()])

    assert plans == [
        sync.SyncPlan(
            source="example/skill-pack",
            ref="v1.2.3",
            skills=("example-skill",),
            adapter=sync.NATIVE_ADAPTERS["example/skill-pack"],
        )
    ]


def test_build_sync_plan_rejects_non_github_source():
    with pytest.raises(sync.SkillSyncError, match="sourceType"):
        sync.build_sync_plans([locked_skill(source_type="gitlab")])


def test_build_sync_plan_rejects_dependency_without_native_adapter():
    with pytest.raises(sync.SkillSyncError, match="adapter가 없는"):
        sync.build_sync_plans([locked_skill(source="example/repo")])


def test_build_sync_plan_rejects_skill_not_owned_by_adapter(native_adapter):
    with pytest.raises(sync.SkillSyncError, match="지원하지 않는 Skill"):
        sync.build_sync_plans([locked_skill(name="another-skill")])


def test_build_sync_plan_rejects_mixed_refs_for_same_source(native_adapter):
    with pytest.raises(sync.SkillSyncError, match="서로 다른 ref"):
        sync.build_sync_plans(
            [
                locked_skill(name="example-skill", ref="v1.2.3"),
                locked_skill(name="example-skill", ref="main"),
            ]
        )


def test_read_locked_skills_requires_ref(tmp_path: Path):
    lock = tmp_path / "skills-lock.json"
    lock.write_text(
        json.dumps(
            {
                "version": 1,
                "skills": {
                    "example-skill": {
                        "source": "example/skill-pack",
                        "sourceType": "github",
                    }
                },
            }
        ),
        encoding="utf-8",
    )

    with pytest.raises(sync.SkillSyncError, match="고정된 ref"):
        sync.read_locked_skills(lock)


def test_read_locked_skills_rejects_option_like_ref(tmp_path: Path):
    lock = tmp_path / "skills-lock.json"
    lock.write_text(
        json.dumps(
            {
                "version": 1,
                "skills": {
                    "example-skill": {
                        "source": "example/skill-pack",
                        "sourceType": "github",
                        "ref": "--upload-pack=evil",
                    }
                },
            }
        ),
        encoding="utf-8",
    )

    with pytest.raises(sync.SkillSyncError, match="지원하지 않는 ref"):
        sync.read_locked_skills(lock)


def test_checkout_path_is_stable_and_source_scoped(tmp_path: Path):
    first = sync.checkout_path("example/skill-pack", tmp_path)
    second = sync.checkout_path("example/skill-pack", tmp_path)
    other = sync.checkout_path("another/skill-pack", tmp_path)

    assert first == second
    assert first != other
    assert first.parent == tmp_path


@pytest.mark.parametrize("dry_run", [False, True])
def test_empty_lock_does_not_install(tmp_path: Path, monkeypatch, capsys, dry_run):
    lock = tmp_path / "skills-lock.json"
    original = json.dumps({"version": 1, "skills": {}})
    lock.write_text(original, encoding="utf-8")
    monkeypatch.setattr(sync, "NATIVE_ADAPTERS", {})
    monkeypatch.setattr(
        sync,
        "ensure_checkout",
        lambda *_args, **_kwargs: pytest.fail("empty lock must not checkout"),
    )
    monkeypatch.setattr(
        sync,
        "run_native_installer",
        lambda *_args, **_kwargs: pytest.fail("empty lock must not install"),
    )

    cache = tmp_path / "cache"
    sync.sync_locked_skills(dry_run=dry_run, lock_path=lock, cache_root=cache)

    assert lock.read_text(encoding="utf-8") == original
    assert not cache.exists()
    assert "설치할 project Skill dependency가 없습니다." in capsys.readouterr().out


def test_dry_run_is_lock_read_only(tmp_path: Path, monkeypatch, capsys, native_adapter):
    lock = tmp_path / "skills-lock.json"
    original = json.dumps(
        {
            "version": 1,
            "skills": {
                "example-skill": {
                    "source": "example/skill-pack",
                    "ref": "v1.2.3",
                    "sourceType": "github",
                    "skillPath": "codex/skills/example-skill/SKILL.md",
                    "computedHash": "deadbeef",
                }
            },
        },
        indent=2,
    )
    lock.write_text(original, encoding="utf-8")

    monkeypatch.setattr(
        sync,
        "ensure_checkout",
        lambda *_args, **_kwargs: pytest.fail("dry-run must not checkout"),
    )
    monkeypatch.setattr(
        sync,
        "run_native_installer",
        lambda *_args, **_kwargs: pytest.fail("dry-run must not install"),
    )

    sync.sync_locked_skills(
        dry_run=True,
        lock_path=lock,
        cache_root=tmp_path / "cache",
    )

    assert lock.read_text(encoding="utf-8") == original
    assert "native:skill-pack" in capsys.readouterr().out


def test_ensure_checkout_pins_origin_and_fetches_exact_locked_ref(
    tmp_path: Path, monkeypatch, native_adapter
):
    plan = sync.build_sync_plans([locked_skill()])[0]
    calls: list[tuple[list[str], Path | None]] = []

    monkeypatch.setattr(sync.shutil, "which", lambda command: f"/usr/bin/{command}")
    monkeypatch.setattr(
        sync,
        "run_checked",
        lambda command, cwd=None: calls.append((command, cwd)),
    )

    checkout = sync.ensure_checkout(plan, tmp_path)
    commands = [command for command, _cwd in calls]
    source_url = "https://github.com/example/skill-pack.git"

    assert checkout == sync.checkout_path(plan.source, tmp_path)
    assert calls[0][0][:3] == ["git", "clone", "--filter=blob:none"]
    assert [
        "git",
        "-C",
        str(checkout),
        "remote",
        "set-url",
        "origin",
        source_url,
    ] in commands
    assert [
        "git",
        "-C",
        str(checkout),
        "fetch",
        "--depth",
        "1",
        "--force",
        "origin",
        "v1.2.3",
    ] in commands


@pytest.mark.parametrize(("platform", "args"), [("linux", []), ("win32", ["--copy"])])
def test_native_installer_delegates_vendor_detection_to_upstream(
    tmp_path: Path, monkeypatch, platform: str, args: list[str], native_adapter
):
    plan = sync.build_sync_plans([locked_skill()])[0]
    (tmp_path / "install.sh").write_text("#!/usr/bin/env bash\n", encoding="utf-8")
    calls: list[tuple[list[str], Path | None]] = []

    monkeypatch.setattr(sync.shutil, "which", lambda command: f"/usr/bin/{command}")
    monkeypatch.setattr(
        sync,
        "run_checked",
        lambda command, cwd=None: calls.append((command, cwd)),
    )

    with monkeypatch.context() as patch:
        patch.setattr(sync.sys, "platform", platform)
        sync.run_native_installer(plan, tmp_path)

    assert calls == [(["/usr/bin/bash", "install.sh", *args], tmp_path)]
