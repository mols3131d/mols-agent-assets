---
name: mols-spawn-subagent
description: >-
  Load before spawning, delegating to, or reusing a subagent or independent
  agent session. Even without an explicit request to delegate, load when a task
  risks polluting the main context, calls for independent ownership or review,
  or would benefit from another agent working in parallel or in the background.
  Skip requests limited to designing subagents.
compatibility: Spawning requires authorized runtime delegation tools or independent session tools.
targets: ["*"]
---

## 1. Spawn Gate

다음 중 하나에 해당하면 위임 가능 여부와 실행 방식을 확인한다. 해당하지 않으면 직접 처리한다.

- OWNER나 적용 지침이 에이전트 호출 또는 독립 검증을 요구한다.
- 대량 탐색이나 실험의 중간 결과가 주 작업의 맥락을 흐릴 수 있다.
- 별도 에이전트가 작업을 책임지거나 독립적으로 판단할 필요가 있다.
- 여러 작업을 병렬로 처리해 시간을 줄이거나, 오래 걸리는 작업을 백그라운드에 맡겨 다른 작업을 이어갈 수 있다.

## 2. Delegation and Execution Mode

호출자와 대상의 클래스는 각 이름의 `mols-<a|b|c|d>-<name>` 표기로만 판별한다.

- 양쪽 모두 클래스가 있을 때만 호출자 행의 위임 대상 제한을 적용한다.
- 클래스 표기가 없는 자산의 호출 가능 여부와 실행 방식은 네이티브 필드와 런타임 기본값을 따른다.
- 상대의 클래스 유무와 관계없이 `A`는 OWNER만 선택할 수 있고 `D`는 하위 위임을 할 수 없다.

| 클래스 | 위임 대상 | 호출될 때의 실행 방식 |
| --- | --- | --- |
| A (Chief) | B, C, D | OWNER 직접 선택 |
| B (Lead) | C, D | `Independent` 우선 |
| C (Branch) | D | `Native` 우선 |
| D (Leaf) | 없음 | `Native` 전용 |

### Session Capabilities

호출 대상이 `B`나 `C`이면 각 방식이 역할과 작업에 필요한 기능을 지원하는지 확인한다. 백그라운드 실행, 대화 종료 후 세션 유지, 같은 세션 재호출, 하위 위임은 각각 구분한다. `B`에는 세션 유지·재호출·하위 위임이 모두 필요하다.

지원 여부는 현재 세션의 도구·환경 변수·명시된 컨텍스트로 판단한다. 호출 도구의 존재만으로 개별 기능을 추정하거나 CLI·스킬 설치 여부로 호스트를 추정하지 않는다.

두 방식 모두 필요한 기능을 지원하면 클래스별 우선순위를 따른다. 한쪽만 충족하면 그 방식을 쓴다. 어느 쪽도 충족한다고 확인할 수 없으면 위임하지 않고 부족하거나 확인되지 않은 기능을 밝힌다.

## 3. Execute

| Mode | Action |
| --- | --- |
| `Native` | 현재 런타임의 기본 서브에이전트 호출 도구를 사용한다. |
| `Independent` | 역할·범위·작업 공간이 맞고 필요한 기능을 지원하는 기존 독립 세션이 있으면 재사용한다. 없으면 현재 호스트(ADE)의 독립 세션 도구로 새 세션을 생성한다. |
