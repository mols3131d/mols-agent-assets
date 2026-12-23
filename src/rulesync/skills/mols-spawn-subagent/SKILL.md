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

다음 중 하나라도 해당하면 위임 가능 여부와 방식을 확인한다. 아니면 직접 처리한다.

- OWNER나 적용 지침이 호출 또는 독립 검증을 요구한다.
- 대량 탐색·실험 결과가 주 작업의 맥락을 흐릴 수 있다.
- 다른 에이전트가 작업을 책임지거나 독립적으로 판단해야 한다.
- 병렬 실행으로 시간을 줄이거나 긴 작업을 백그라운드에 맡겨 다른 일을 이어갈 수 있다.

## 2. Delegation and Execution Mode

클래스는 이름의 `mols-<a|b|c|d>-<name>` 표기로만 판별한다.

- 양쪽 모두 클래스가 있을 때만 호출자 행의 위임 대상 제한을 적용한다.
- 클래스가 없는 자산의 호출 가능 여부와 실행 방식은 네이티브 필드와 런타임 기본값을 따른다.
- 상대에게 클래스가 없어도 `A`는 OWNER만 호출할 수 있고 `D`는 하위 위임할 수 없다.

| 클래스 | 위임 대상 | 호출될 때의 실행 방식 |
| --- | --- | --- |
| A (Chief) | B, C, D | OWNER 직접 호출 |
| B (Lead) | C, D | `Independent` 우선 |
| C (Branch) | D | `Native` 우선 |
| D (Leaf) | 없음 | `Native` 전용 |

### Session Capabilities

대상이 `B`나 `C`면 역할·작업에 필요한 기능을 방식별로 확인한다.

- 백그라운드 실행, 대화 종료 후 세션 유지, 같은 세션 재호출, 하위 위임은 별개다. `B`는 세션 유지·재호출·하위 위임이 필수다.
- 현재 세션의 도구·환경 변수·명시된 맥락만 근거로 삼는다. 호출 도구만으로 개별 기능을, CLI·스킬 설치만으로 호스트를 추정하지 않는다.
- 요건 충족이 확인된 방식만 쓴다. 둘 다 가능하면 표의 우선순위를 따른다. 없으면 위임하지 않고 미지원·미확인 기능을 밝힌다.

## 3. Execute

| Mode | Action |
| --- | --- |
| `Native` | 런타임의 기본 서브에이전트 호출 도구를 쓴다. |
| `Independent` | 역할·범위·작업 공간·필수 기능이 맞는 독립 세션을 재사용한다. 없으면 현재 호스트(ADE)의 독립 세션 도구로 생성한다. |
