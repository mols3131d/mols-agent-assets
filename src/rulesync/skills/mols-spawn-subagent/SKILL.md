---
name: mols-spawn-subagent
description: >-
  Load before spawning, reusing, or delegating to a subagent or independent agent session.
  Even without a delegation request, load when context isolation, independent
  ownership or review, or parallel or background work would help.
  Skip requests limited to subagent design.
compatibility: Spawning requires authorized runtime delegation tools or independent session tools.
targets: ["*"]
---

## 1. Spawn Gate

하나라도 해당하면 위임 가능 여부·방식 확인한다. 아니면 직접 처리한다.

- OWNER나 적용 지침이 호출·독립 검증 중 하나 이상 요구한다.
- 대량 탐색·실험 결과가 주 작업 맥락 흐릴 수 있다.
- 다른 에이전트가 작업 책임지거나 독립 판단해야 한다.
- 병렬 실행으로 시간 줄이거나 긴 작업 백그라운드에 맡겨 다른 일 이어갈 수 있다.

## 2. Delegation and Execution Mode

클래스는 이름의 `mols-<a|b|c|d>-<name>` 표기로만 판별한다.

- 양쪽 모두 클래스 있을 때만 호출자 행의 위임 대상 제한 적용한다.
- 클래스 없는 자산의 호출 가능 여부·실행 방식은 네이티브 필드·런타임 기본값 따른다.
- 상대 클래스 없어도 `A`는 OWNER만 호출 가능하고 `D`는 하위 위임 불가하다.

| 클래스 | 위임 대상 | 호출될 때의 실행 방식 |
| --- | --- | --- |
| A (Chief) | B, C, D | OWNER 직접 호출 |
| B (Lead) | C, D | `Independent` 우선 |
| C (Branch) | D | `Native` 우선 |
| D (Leaf) | 없음 | `Native` 전용 |

### Session Capabilities

독립 판단이 필요하거나 기존 맥락이 판단을 편향시킬 수 있으면 이전 대화를 상속하지 않는 새 세션을 쓴다.

대상이 `B`나 `C`면 역할과 작업에 필요한 기능을 방식별로 확인한다.

- 백그라운드 실행, 대화 종료 후 세션 유지, 같은 세션 재호출, 하위 위임은 별개다. `B`는 세션 유지·재호출·하위 위임 필수다.
- 역할이 `lead`로 명시된 별도 프로필에 구현을 위임할 때도 세션 유지·재호출·하위 위임을 확인한다. 두 방식 모두 충족하면 `Independent`를 우선한다. 프로필 이름만으로 역할을 판단하지 않는다.
- 현재 세션 도구·환경 변수·명시된 맥락만 근거로 삼는다. 호출 도구만으로 개별 기능을, CLI·스킬 설치만으로 호스트를 추정하지 않는다.
- 요건 충족 확인된 방식만 쓴다. 둘 다 가능하면 표 우선순위 따른다. 없으면 위임하지 않고 미지원·미확인 기능 밝힌다.

## 3. Brief

- 기존 대화 없이 작업할 수 있도록 목표, 배경, 담당 범위, 제약과 완료 조건을 전달한다.
- 원래 요청의 의도와 권한을 유지한다. 조사·자문·검토를 구현으로 확대하지 않는다.
- 관련 자료의 경로와 용도를 명시한다.
- 작업을 인계할 때는 현재 상태, 결정 근거, 실패하거나 포기한 시도와 이유를 덧붙인다.
- 독립 분석에는 같은 목표와 원자료를 제공한다. 선행 가설과 다른 에이전트의 결론은 제외한다.

## 4. Execute

같은 쟁점의 후속 자문이나 `Independent` 실행에서는 맥락을 이어도 될 때만 기존 세션을 재사용한다.
역할·범위·작업 공간·필수 기능이 맞는 세션이 없으면 새로 만든다.

| Mode | Action |
| --- | --- |
| `Native` | 런타임 기본 서브에이전트 호출 도구를 쓴다. |
| `Independent` | 현재 호스트(ADE)의 독립 세션 도구를 쓴다. |
