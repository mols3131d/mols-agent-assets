---
name: mols-spawn-subagent
description: >-
  Load before spawning or reusing a subagent or independent agent session.
  Also load when the user or instructions require delegation or independent review,
  or when a separate owner, independent judgment, context isolation, or parallel or
  background execution would materially help. Use to check an uncertain delegation.
  Skip requests limited to subagent design.
compatibility: >-
  Spawning requires authorized runtime delegation tools or independent session tools.
  Delegation with a session checkpoint and checkpoint handoffs require mols-work-state.
targets: ["*"]
---

## 1. Spawn Gate

같은 범위의 이전 호출 상태가 불명확하면 [Request State](#request-state)를 먼저 따른다.

아래 상황에서는 위임 가능 여부와 실행 방식을 확인한다. 그 외에는 직접 처리한다.

- OWNER나 적용 지침이 위임 또는 독립 검증을 요구한다.
- 작업 일부에 별도 담당자가 필요하거나 선행 판단과 독립적인 검토가 필요하다.
- 대량 탐색이나 실험의 맥락을 분리하면 주 작업에 집중할 수 있다.
- 병렬 실행으로 전체 소요 시간을 줄이거나 긴 작업을 맡기고 다른 작업을 이어갈 수 있다.

## 2. Available Agents

- 네이티브 런타임이 제공하는 역할 정의와 호출 도구를 확인한다.
- ADE를 사용 중이면 훅이나 호스트 스킬이 제공한 지침에 따라 CLI·MCP·환경 변수에서 추가 호출 대상을 확인한다. 현재 세션에서 확인한 대상과 기능을 사용한다.
- 호출자와 대상의 위임 제약을 확인한다. 작업에 필요한 세션 유지·재호출·하위 위임·백그라운드 실행 기능을 각각 확인한다.
- 요건을 충족하는 방식 중 요청이나 역할에서 정한 방식과 선호를 따른다. 선호가 없고 둘 다 적합하면 네이티브 호출을 우선한다. 적합한 방식이 확인되지 않으면 호출을 보류하고 확인이 필요한 요건을 알린다.

## 3. Brief

- 기존 대화 없이 작업할 수 있도록 목표, 배경, 담당 범위, 제약과 완료 조건을 전달한다.
- 원래 요청의 의도와 권한을 유지한다. 조사·자문·검토를 구현으로 확대하지 않는다.
- 관련 자료의 경로와 용도를 명시한다.
- 작업을 인계할 때는 현재 상태, 결정 근거, 실패하거나 포기한 시도와 이유를 덧붙인다.
- 세션 체크포인트를 인계할 때는 `mols-work-state`의 Work Wrap-up을 따른다.
- 독립 분석이나 선행 결론의 영향을 줄이기 위한 재검토에는 같은 목표와 원자료를 제공한다. 선행 가설과 다른 에이전트의 결론은 제외한다.

## 4. Execute

- 독립 판단이 필요하거나 이전 결론이 새 판단을 편향시킬 수 있으면 이전 대화를 상속하지 않는 새 세션을 쓴다.
- 그 외에는 이전 맥락을 이어도 되는 기존 세션 중 역할·범위·작업 공간·필수 기능이 맞는 세션을 재사용한다. 재사용할 세션이 없으면 권한 범위에서 새 세션을 만든다.
- 호출 방법은 선택한 런타임이나 ADE의 지침을 따른다.

### Request State

1. 체크포인트를 쓰는 작업에서는 호출 전에 담당 범위, 위임 식별자와 미확인 상태를 `mols-work-state` 기록에 남긴다. 런타임이 조회 가능한 이름이나 메타데이터를 지원하면 호출에 같은 식별자를 붙인다.
2. 응답을 확인하면 세션 식별자와 상태를 확보한다. 체크포인트가 있으면 갱신한다. 응답을 잃었거나 작업을 재개하면 런타임에서 기존 호출의 수락 여부와 세션 상태를 확인한다.
3. 조회 결과에 따라 같은 범위의 작업을 처리한다.
   - 실행 중인 위임은 담당 세션에 유지한다.
   - 호출이 반영되지 않았거나 담당 세션이 범위를 반환했다고 확인하면 남은 일을 직접 수행하거나 재위임할 수 있다.
   - 수락 여부나 담당 상태가 끝내 불명확하면 그 범위의 변경·재위임·통합·완료 판정을 보류하고 요청자에게 알린다. 같은 작업은 읽기 전용 조사라도 직접 수행하지 않는다.
