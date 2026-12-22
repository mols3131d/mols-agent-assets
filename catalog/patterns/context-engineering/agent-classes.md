---
description: 에이전트를 위임 계층과 세션 계약에 따라 A–D 클래스(Chief·Lead·Branch·Leaf)와 mols-<class>-<name> 네이밍으로 구분하는 reusable pattern입니다.
---

# Agent Classes

스폰과 실행 계약을 `A`–`D` 4개 에이전트 클래스로 구분한다. 클래스는 위임·세션 계약의 구분이며 모델·전문성 등급이 아니다.

## Naming Convention

`A`–`C` 클래스는 이름의 `<class>` 접두사(`mols-<class>-<name>`, 소문자 `a`–`c`)로 소속 클래스를 식별한다. `D` 클래스(Leaf)는 클래스 접두사를 생략한다(`mols-<name>`).

## Class Definitions

| Class | Role | Caller | Can Spawn | Independent Session |
| --- | --- | --- | --- | --- |
| `A` | `Chief` | OWNER | `B`, `C`, `D` | ✅ |
| `B` | `Lead` | OWNER, `A` | `C`, `D` | ✅ |
| `C` | `Branch` | `A`, `B` | `D` | ✅ |
| `D` | `Leaf` | `A`, `B`, `C` | 없음 | ❌ |

- 동일 역할의 하위 호출과 순환 위임을 금지한다.
- `D`는 자체 정의를 사용하는 Leaf Native Subagent이며 다른 에이전트를 호출하거나 `mols-spawn-subagent`를 로드하지 않는다.

## Execution and Session Contract

- **`A` (`Chief`)**: OWNER 전용 최상위 Main 에이전트. 다른 에이전트가 호출할 수 없다.
- **`B` (`Lead`)**: Main으로 실행하거나, 스폰 시 세션 계약(Continuity·Addressability·Delegation)을 충족하는 Native 또는 Independent 세션으로 실행한다.
- **`C` (`Branch`)**: 하위 호출 가능 서브에이전트. Native가 세션 유지를 지원하면 Native로, 지원하지 않으면 Independent 세션으로 실행한다.
- **`D` (`Leaf`)**: 하위 호출 불가 Native(일회성 포함) 전용. Independent 세션으로 대체하지 않는다.

## Spawning Rules

- **`A` → `B`**: `A`는 별도 운영 모드 없이 직접 수행을 기본으로 하며, `B` 수준의 병렬 작업이나 컨텍스트 분리가 필요할 때(또는 명시적 구현 위임 요청이 있을 때) `B`를 호출한다.
- **`B` Session Contract**: `A`가 `B`를 위임할 때는 세션 계약(Continuity, Addressability, Delegation)을 충족하는 Native 또는 Independent 실행 컨텍스트를 사용한다. 브리프에 Main Agent와 위임 관계를 함께 전달한다.
- **`D` Native Only**: `D`에는 세션 지속성·OWNER 직접 접근을 요구하지 않으며 Independent 세션으로 대체하지 않는다. `D`의 직접 선택·대화는 런타임 지원 범위에서 가능하다.
- **No Relaying**: 위임된 구현의 전문 협업·수정·재검증은 담당 `B`가 책임지며 `A`가 중계하지 않는다.

## Multi-Verifier Coordination

복수 리뷰가 유용하면 해당 리뷰를 맡은 호출자(OWNER·`A`·`B`)가 리뷰 목적·대상 범위·포커스·위험에 따라 동일한 검증 에이전트의 별도 인스턴스를 배정한다.

- 각 인스턴스에 공통 기준 리비전과 담당 검토 범위·포커스·판정 기준·필요한 근거를 전달하고 독립 판단을 보존한다.
- 호출자가 검토 공백·중복·상충 발견을 조정하고 결과를 취합한다. 리뷰 종류와 방법론은 대상에 맞는 리뷰 스킬을 따른다.
