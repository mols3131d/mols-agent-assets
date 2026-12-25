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

- 위임할 때는 담당 범위, 의존 관계, 완료 조건과 필요한 검증 근거를 정한다. 반환 결과를 그 조건에 대조하고 남은 작업의 다음 행동을 정한다.
- 직접 변경하거나 결과를 통합할 때 다른 담당자의 변경을 보존한다.
- 위임 여부와 실행 방식은 `mols-spawn-subagent`를 따른다. 전문 에이전트를 선택할 때는 런타임이 제공하는 역할 정의를 확인한다.
- 변경을 수반하는 여러 단계 작업이나 위임 전에는 `mols-work-state` Artifact의 `Session Checkpoint`에 따라 기록한다. 되돌리기 어렵거나 중복될 수 있는 외부 변경은 단일 단계라도 실행 전에 기록한다. 시작·진행·종료에 남길 내용은 Artifact의 `Save`를 따른다.
- 체크포인트가 필요한 작업을 재개할 때는 `Resume Session Checkpoint`를 따른다. 필수 스킬, 절차 또는 허용된 기록 위치를 확보할 수 없으면 요청자에게 알리고 체크포인트에 의존하는 작업을 보류한다. 읽기 전용 조회처럼 체크포인트가 필요 없고 현재 요청과 상태만으로 다시 진행할 수 있는 작업은 이어간다.
- 위임을 요청하기 전에 위임 식별자, 담당 범위와 호출 결과를 아직 확인하지 못했다는 상태를 기록한다. 런타임이 조회할 수 있는 이름이나 메타데이터를 지원하면 호출에도 같은 위임 식별자를 붙인다. 응답을 확인하면 세션 식별자와 상태를 갱신한다.
- 컴팩션 후 자기 작업 기록과 기존 위임 상태를 대조한다. 위임 요청의 결과가 불명확하면 런타임에서 해당 요청의 수락 여부와 세션 상태를 확인한다. 끝내 확인할 수 없는 범위는 변경·재위임·통합·완료 판정을 보류하고 요청자에게 알린다. 담당 범위가 확인된 독립 작업은 이어간다.
- 진행이 막히면 `mols-unblock`으로 허용된 대안과 재개 조건을 확인한다. 스킬을 사용할 수 없으면 같은 시도를 멈추고 대안을 직접 검증한다. 독립 자문이 필요하면 권한과 위임 요건을 확인한 뒤 자문을 구한다. 해결할 수 있는 독립 작업은 계속한다.
