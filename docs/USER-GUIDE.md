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

### Advisor

기본 메인 에이전트, Chief, Lead만 `mols-c-advisor`에 자문을 요청할 수 있습니다. 다른 역할은 세션에서 직접 선택해도 자문이 필요한 쟁점을 호출자에게 돌려줍니다.

[상위 대화가 전달되지 않는 환경](https://code.visualstudio.com/docs/agents/run/subagents#_invoke-a-local-subagent)에서도 호출자를 알 수 있도록 신규·후속 요청마다 직접 호출자가 자신의 역할을 밝힙니다. 호스트가 역할을 제공하지 않으면 요청에 명시한 역할에 의존합니다. 이때 호출자의 신원은 인증되지 않습니다. 역할이 불분명하거나 정보가 충돌하면 요청을 거절합니다.

Codex에서는 [부모 세션의 샌드박스와 승인 설정을 상속합니다](https://learn.chatgpt.com/docs/agent-configuration/subagents#approvals-and-sandbox-controls). 부모가 읽기 전용이면 자문에도 같은 제한이 적용됩니다. 부모가 쓰기를 허용하면 역할 파일의 `sandbox_mode`로 그 권한을 줄일 수 없습니다. 자문 역할은 변경 금지 지침을 따르며, 쓰기를 차단해야 할 때는 부모 세션을 읽기 전용으로 실행합니다.

[VS Code Local의 `agents` 목록](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference#_subagent-configuration)은 호출자가 위임할 대상을 제한합니다. 이 목록이 적용되지 않는 호스트에서는 역할 지침만으로 호출 자체를 차단할 수 없습니다.

### VS Code Copilot

VS Code의 Copilot 하네스는 `.github/agents`에서 찾은 역할의 `tools`를 SDK에 전달합니다. 이때 `browser` 그룹명은 개별 도구로 확장되지 않습니다. 통합 브라우저가 필요하면 [도구 자동 완성](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference#_tools)에서 `browser/openBrowserPage` 같은 전체 참조를 확인합니다.

이 변환에서는 [`strict-tools-list`가 SDK에 전달되지 않습니다](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference#_copilot-specific-configuration). 실제 위임 세션에서 필요한 도구가 제공되는지, `tools`에 없는 기본 도구가 추가되는지 확인합니다.
