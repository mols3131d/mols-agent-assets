---
description: 필요한 Agent Asset, 패턴과 템플릿을 찾아 사용하는 방법을 안내합니다.
---

# User Guide

## Browse

- Agent Assets: [Rules](../src/rulesync/rules/) · [Skills](../src/rulesync/skills/) · [Subagents](../src/rulesync/subagents/)
- [Mols Akashic](../src/rulesync/skills/mols-akashic/SKILL.md) · [Templates](../catalog/templates/)

## Direct Use

필요한 자산을 직접 참고하거나 사용하는 도구의 형식에 맞게 가져옵니다. Skill은 지원 파일을 포함해 디렉터리 단위로 가져옵니다. 원본 `SKILL.md`의 `compatibility`와 본문에서 필요한 도구와 함께 가져올 스킬을 확인합니다. Rulesync로 생성한 파일에는 대상에 따라 이 필드가 빠질 수 있습니다.

Chief 또는 Lead의 네이티브 자산과 Paseo 프로필은 [mols-orchestrating](../src/rulesync/skills/mols-orchestrating/SKILL.md)을 사용합니다. 직접 가져올 때는 스킬 디렉터리와 `compatibility`에 명시된 필수 스킬을 같은 리비전에서 함께 설치합니다.

`src/rulesync`에서 Codex용 공용 자산을 빈 디렉터리에 생성하는 예입니다. Chief와 Lead의 네이티브 자산을 생성하는 대상은 `codexcli`, `copilot`, `antigravity-ide`, `antigravity-cli`입니다. `--output-roots`에는 빈 디렉터리의 절대 경로를 지정합니다.

```sh
(cd src/rulesync && mise exec -- rulesync generate --input-roots . \
  --targets codexcli --features subagents,skills --output-roots /path/to/empty-directory)
```

생성 후 필요한 네이티브 파일과 스킬 디렉터리를 프로젝트 내 같은 상대 경로로 가져옵니다. 별도 worktree를 쓰면 실행 worktree에도 자산을 설치하거나 프로바이더의 사용자 범위 설치를 사용합니다.

위 명령은 Codex의 [네이티브 에이전트 파일](https://learn.chatgpt.com/docs/agent-configuration/subagents#custom-agents)과 스킬을 생성합니다. OWNER가 Chief를 최상위 세션으로 시작하려면 [Paseo 프로필 설정 조각](../src/paseo/config.json)의 `agentProfiles` 항목을 호스트 `config.json`의 `daemon.agentProfiles`에 병합합니다. 기존의 같은 `id`는 해당 항목을 갱신합니다. 설정 적용 후 새 세션의 모델 선택 메뉴에서 Chief 프로필을 선택합니다. [Paseo 설정](https://paseo.sh/docs/configuration.md) · [Paseo Agent Profiles](https://paseo.sh/docs/agent-profiles.md)

## Rulesync Targets

프로젝트의 같은 `.agents/skills` 경로에 여러 대상이 출력되면 같은 스킬도 메타데이터가 다를 수 있습니다. `agentsskills`와 `codexcli` 등을 함께 쓸 때는 원본의 `targets`를 확인하고, 경로가 겹치는 스킬은 한 대상을 기준으로 생성하고 검사합니다.
