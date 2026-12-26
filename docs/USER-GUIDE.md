---
description: 필요한 Agent Asset, 패턴과 템플릿을 찾아 사용하는 방법을 안내합니다.
---

# User Guide

## Browse

- Agent Assets: [Rules](../src/rulesync/rules/) · [Skills](../src/rulesync/skills/) · [Subagents](../src/rulesync/subagents/)
- [Mols Akashic](../src/rulesync/skills/mols-akashic/README.md) · [Templates](../catalog/templates/)

## Direct Use

필요한 자산을 직접 참고하거나 사용하는 도구의 형식에 맞게 가져옵니다. Skill은 지원 파일을 포함해 디렉터리 단위로 가져옵니다. 원본 `SKILL.md`의 `compatibility`와 본문에서 필요한 도구와 함께 가져올 스킬을 확인합니다. Rulesync로 생성한 파일에는 대상에 따라 이 필드가 빠질 수 있습니다.

## Rulesync Targets

프로젝트의 같은 `.agents/skills` 경로에 여러 대상이 출력되면 같은 스킬도 메타데이터가 다를 수 있습니다. `agentsskills`와 `codexcli` 등을 함께 쓸 때는 원본의 `targets`를 확인하고, 경로가 겹치는 스킬은 한 대상을 기준으로 생성하고 검사합니다.

### VS Code Copilot

VS Code의 Copilot 하네스는 `.github/agents`에서 찾은 역할의 `tools`를 SDK에 전달합니다. 이때 `browser` 그룹명은 개별 도구로 확장되지 않습니다. 통합 브라우저가 필요하면 [도구 자동 완성](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference#_tools)에서 `browser/openBrowserPage` 같은 전체 참조를 확인합니다.

이 변환에서는 [`strict-tools-list`가 SDK에 전달되지 않습니다](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference#_copilot-specific-configuration). 실제 위임 세션에서 필요한 도구가 제공되는지, `tools`에 없는 기본 도구가 추가되는지 확인합니다.
