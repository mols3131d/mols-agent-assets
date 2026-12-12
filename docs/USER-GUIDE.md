---
description: 필요한 Agent Asset, 패턴과 템플릿을 찾아 사용하는 방법을 안내합니다.
---

# User Guide

## Browse

- Agent Assets: [Rules](../src/rulesync/rules/) · [Skills](../src/rulesync/skills/) · [Subagents](../src/rulesync/subagents/)
- Catalog: [Patterns](../catalog/patterns/) · [Templates](../catalog/templates/)

## Direct Use

필요한 자산을 직접 참고하거나 사용하는 도구의 형식에 맞게 가져옵니다. Skill은 지원 파일을 포함해 디렉터리 단위로 가져옵니다. 원본 `SKILL.md`의 `compatibility`와 본문에서 필요한 도구와 함께 가져올 스킬을 확인합니다. Rulesync로 생성한 파일에는 대상에 따라 이 필드가 빠질 수 있습니다.

Lead와 Implementer의 등록용 에이전트 자산은 역할 정본이 들어 있는 `mols-orchestrator` 스킬과 함께 가져옵니다. Verifier·Researcher·Advisor는 자체 Native 자산입니다. `mols-rpi`는 RPI를 사용하는 경우 별도로 가져옵니다.

## Rulesync Targets

프로젝트의 같은 `.agents/skills` 경로에 여러 대상이 출력되면 같은 스킬도 메타데이터가 다를 수 있습니다. `agentsskills`와 `codexcli` 등을 함께 쓸 때는 원본의 `targets`를 확인하고, 경로가 겹치는 스킬은 한 대상을 기준으로 생성하고 검사합니다.
