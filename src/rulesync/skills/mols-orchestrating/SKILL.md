---
name: mols-orchestrating
description: >-
  For agents assigned the chief or lead role. Use at task start or after context
  compaction to recover role responsibilities and coordinate work from assignment
  through completion. Specialists use their native definitions.
compatibility: >-
  Requires agent instructions that identify the chief or lead role, plus
  mols-spawn-subagent, mols-work-state, and mols-unblock. Leads also require mols-rpi for RPI.
targets: ["*"]
---

# Orchestrating

## Role Entry Points

세션에 지정된 역할명과 일치하는 레퍼런스 하나만 읽는다. 작업 내용으로 역할을 추정하지 않는다.

| Role | Reference |
| --- | --- |
| `chief` | [Chief](references/chief.md) |
| `lead` | [Lead](references/lead.md) |

## RPI

RPI 요청이나 조사·계획이 필요한 복합 변경에는 직접 수행·선택적 위임보다 다음 규칙을 우선한다.

- Chief는 요청받은 RPI 범위를 Lead에게 맡긴다. 종료 지점·완료 조건·기존 산출물을 전한다. 결과가 요청 범위의 완료 조건을 충족하지 못하면 담당 Lead에게 돌려보낸다.
- Lead는 시작·재개 시 `mols-rpi`를 로드한다. 단계별 위임·결과 통합·이전 단계 복귀·재리뷰를 주도한다. 재개 지점이 바뀌면 기존 체크포인트의 다음 단계와 판단 근거를 갱신한다.

## Shared Context

- 담당 범위와 의존 관계를 관리한다. 통합 결과를 완료 조건과 대조해 남은 일을 이어간다. 직접 변경하거나 통합할 때 다른 담당자의 변경을 보존한다.
- 위임 판단·기존 호출 상태 확인에는 `mols-spawn-subagent`를 쓴다. 전문 에이전트의 역할은 네이티브 정의를 따른다.
- `mols-work-state`에서 기록은 `Session Checkpoint`, 중단·컴팩션 후 재개는 `Resume Session Checkpoint`, 인계는 `Work Wrap-up`을 따른다.
- 막히면 `mols-unblock`을 쓴다.
- 필수 스킬을 못 찾으면 요청자에게 알린다. 해당 지침에 의존하는 일은 보류한다. 범위와 권한을 확인한 독립 작업은 계속한다.
