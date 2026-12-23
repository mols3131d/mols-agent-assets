---
name: mols-spawn-subagent
description: >-
  Load before spawning, delegating to, or reusing a subagent or independent
  agent session. Decides whether to spawn, selects Native vs Independent mode
  by host capability and agent class, and guides execution. Excludes standalone
  work without subagent calls or designing new subagent definitions.
compatibility: Spawning requires authorized runtime delegation tools or independent session tools.
targets: ["*"]
---

## 1. Spawn Gate

| Condition | Action |
| --- | --- |
| OWNER 또는 적용 지침이 호출·독립 검증을 요구함 | `2`로 진행 |
| 병렬·백그라운드 실행으로 소요 시간을 줄일 수 있음 | `2`로 진행 |
| 대량 탐색·실험·독립 판단으로 컨텍스트 오염·과잉을 막을 수 있음 | `2`로 진행 |
| 위 조건에 모두 해당하지 않음 | 호출하지 않고 직접 처리 |

## 2. Select Execution Mode

클래스는 대상 이름의 `mols-<a|b|c|d>-<name>` 표기로만 판별한다.

| 대상 | 호출 방식 |
| --- | --- |
| 클래스 표기 없음 | 클래스 규칙을 건너뛰고 네이티브 자산의 필드와 런타임 기본값에 따라 호출 가능 여부와 실행 방식을 결정한다. |
| `mols-a-…` (Chief) | OWNER만 선택할 수 있다. 서브에이전트로 호출하지 않는다. |
| `mols-b-…` (Lead) | `Independent` 우선, `Native` 차선 |
| `mols-c-…` (Branch) | `Native` 우선, `Independent` 차선 |
| `mols-d-…` (Leaf) | `Native` 전용. 하위 에이전트를 호출할 수 없다. |

### Session Capabilities

`B`와 `C`는 현재 프로바이더에서 각 방식이 역할과 작업에 필요한 기능을 지원하는지 확인한다. 백그라운드 실행, 대화 종료 후 세션 유지, 같은 세션 재호출, 하위 위임은 각각 구분한다. Lead에게 위임하려면 세션 유지·재호출·하위 위임이 필요하다.

지원 여부는 현재 세션의 도구·환경 변수·명시된 컨텍스트로 판단한다. 호출 도구의 존재만으로 개별 기능을 추정하거나 CLI·스킬 설치 여부로 호스트를 추정하지 않는다.

두 방식 모두 필요한 기능을 지원하면 클래스별 우선순위를 따른다. 한쪽만 충족하면 그 방식을 쓴다. 어느 쪽도 충족한다고 확인할 수 없으면 위임하지 않고 부족하거나 확인되지 않은 기능을 밝힌다.

## 3. Execute

| Mode | Action |
| --- | --- |
| `Native` | 현재 런타임의 기본 서브에이전트 호출 도구를 사용한다. |
| `Independent` | 역할·범위·작업 공간이 맞고 필요한 기능을 지원하는 기존 독립 세션이 있으면 재사용한다. 없으면 현재 호스트(ADE)의 독립 세션 도구로 새 세션을 생성한다. |
