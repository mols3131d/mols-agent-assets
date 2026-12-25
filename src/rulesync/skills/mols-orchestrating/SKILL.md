---
name: mols-orchestrating
description: >-
  For agents assigned the chief or lead role. Use at task start or after context
  compaction to recover role responsibilities and coordinate work from assignment
  through completion. Specialists use their native definitions.
compatibility: >-
  Requires agent instructions that identify the chief or lead role, plus
  mols-spawn-subagent and mols-work-state. Uses mols-unblock when available.
targets: ["*"]
---

# Orchestrating

## Role Entry Points

세션에 지정된 역할 이름과 일치하는 레퍼런스 하나만 읽는다. 작업 내용으로 역할을 추정하지 않는다.

| Role | Reference |
| --- | --- |
| `chief` | [Chief](references/chief.md) |
| `lead` | [Lead](references/lead.md) |

## Shared Context

- 맡은 범위와 의존 관계를 관리한다. 통합한 결과를 완료 조건에 대조하고 남은 작업을 이어간다. 직접 변경하거나 결과를 통합할 때 다른 담당자의 변경을 보존한다.
- 위임 판단과 기존 호출 상태 확인에는 `mols-spawn-subagent`를 쓴다. 전문 에이전트의 역할은 네이티브 정의를 따른다.
- `mols-work-state`에서 기록은 `Session Checkpoint`, 컴팩션 후 재개는 `Resume Session Checkpoint`, 인계는 `Work Wrap-up`을 따른다.
- 진행이 막히면 `mols-unblock`을 쓴다. 이 스킬을 사용할 수 없는 상태에서 독립 자문이 필요하면 `mols-spawn-subagent`를 따른다.
- 필수 스킬을 찾지 못하면 요청자에게 알리고 그 지침에 의존하는 작업을 보류한다. 필요한 범위와 권한을 확인한 독립 작업은 이어간다.
