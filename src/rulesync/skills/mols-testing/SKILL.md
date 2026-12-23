---
name: mols-testing
description: >-
  Select software test levels or design, implement, and verify tests.
  Covers unit, component integration, system, system integration, and acceptance
  testing. Excludes product defect fixes, mechanical architecture harnesses,
  general code review, and agent asset evaluation.
targets: ["*"]
---

## Level Selection

| Level | SUT Boundary |
| --- | --- |
| `Unit` | 개별 구현 단위의 독립 동작과 불변식 |
| `Component Integration` | 단일 시스템 내부 컴포넌트 간 실제 interface와 data·status 흐름 |
| `System` | 완성된 단일 시스템의 외부 관찰 가능 동작과 시스템 요구사항 |
| `System Integration` | 별도 시스템 간 실제 상호작용과 연동 contract |
| `Acceptance` | 사용자·비즈니스 인수 기준(acceptance criteria) 충족 여부 |

- test file 위치, 프로세스 수, 사용 tool이 아니라 검증 목적과 SUT(System Under Test) 경계로 level을 판단한다.
- Acceptance는 인수 기준을 신뢰성 있게 관찰할 경계를 선택하며 항상 전체 시스템 실행을 요구하지 않는다.
- E2E는 흐름을 관통하는 전략으로 다루며 고정된 단일 level로 취급하지 않는다.
- 사용자가 지정한 경계만으로 대상 위험을 관찰할 수 없으면 그 이유와 필요한 추가 검증 경계를 구분해 알린다.

## Principles

- 현재 code 구현이 아니라 명시적 요구사항·contract·불변식을 test basis로 삼는다.
- test basis가 없거나 상충하면 기대 결과(oracle)를 추측으로 확정하지 않고 불확실성을 드러낸다.
- 대상 위험을 충분히 관찰할 수 있는 가장 작은 경제적 경계를 선택한다.
- 다른 level에서만 드러나는 위험이나 의미 있는 독립 검증 증거는 중복으로 간주하지 않는다.
- 관찰 가능한 동작과 결과를 우선 검증한다.
- 호출 횟수·순서·내부 status는 그 자체가 명시적 contract이거나 실제 위험일 때만 검증한다.
- 기대 결과(oracle)는 검증 대상의 알고리즘이나 현재 출력을 그대로 복제하지 않고 독립된 명세·규칙·계산·불변식에서 도출한다.
- 실제 의존성과 test double(Fake·Stub·Mock)은 검증 목적, contract 충실도, 격리, 결정성, cost에 맞춰 선택한다.
- test double은 필요한 협력 contract를 충실히 표현하되 검증하려는 대상 동작이나 핵심 상호작용 자체를 대체하지 않는다.
- 기존 test harness와 유효한 검증 증거를 재사용한다.
- coverage 수치, test 수, 고정된 level 비율을 품질 목표로 삼지 않는다.

## Common Activities

요청된 action(설계, 구현, 검증)에 해당하는 단계만 수행한다.

### Design

- test basis와 기존 검증을 대조해 보호할 contract, 탐지할 현실적 결함, 관찰 지점을 정한다.
- 기존 test 확장으로 충분하면 새 test를 늘리지 않고 재사용한다.
- 단일 사례, 경계값, 속성(property), status 전이, 시나리오, 비교 검증 중 위험 구분력이 높은 기법을 선택한다.
- test 전용 제품 interface 추가를 전제하거나 별도 설계 문서를 강제하지 않는다.
- cost, 연산 자원, network(격리된 local 통신과 외부 접근 구분), 외부 service 등 실행 환경 요구사항을 식별한다.

### Implementation

- 고정된 level 순서 대신 위험, 추가 검증 가치, 선행 조건, cost를 기준으로 구현 순서를 정한다.
- 버그 수정은 결함 재현에, 리팩토링은 기존 동작 보존에 집중한다.
- 기존 test runner, 실행 entry point, 선택 기능, fixture를 활용하고 필요한 최소 실행 기반만 확보한다.
- 검증할 동작별로 test를 나눈다. test 이름에 동작과 조건을 명시한다.
- 공통 fixture와 유틸리티는 실제 재사용 필요가 확인될 때만 구성한다.
- 각 test에서 입력, 실행할 동작과 기대 결과를 함께 보여 준다.
- 공통 fixture를 사용해도 결과를 좌우하는 전제는 각 test에 명시한다.
- assertion이 실패하면 메시지에서 해당 사례와 위반한 계약을 식별할 수 있게 한다.
- status·시간·난수·동시성·환경을 필요한 만큼 통제한다.
- 작은 단위로 test를 추가하며 안전한 범위에서 관련 test를 실행해 피드백을 얻는다.
- test가 획득한 리소스는 실패 시에도 기존 생명주기 기능으로 정리하되, test가 소유하거나 정리 권한을 가진 리소스만 정리한다.
- 실행 조건(cost, 자원, 외부 network 의존)이 다른 test는 level과 독립적으로 기존 tag·marker·group으로 구분하고 조건이 겹치면 함께 표시한다.
- 고비용 test의 자동 실행을 막고 외부 network 의존 test를 분리 선택·제외할 수 있게 구성한다.
- 수집·초기화 단계에서도 제외된 test의 과금이나 외부 부수 효과가 발생하지 않도록 격리한다.

### Verification

- 실행 전에 대상, 환경, 실행 조건을 확인하고 안전한 수집·선택 결과로 분류·제외 작동을 점검한다.
- 제외된 test를 분류 확인 명목으로 무단 실행하지 않는다.
- test basis와 기존 test를 대조해 핵심 검증 누락과 동일 contract·결함의 중복을 식별한다.
- 중복을 통합할 때도 독립적인 위험이나 다른 경계의 검증 증거는 보존한다.
- test가 실제로 수집·실행되고 assertion이 대상 결과를 검증하는지 확인한다.
- 조기 반환, 조건부 assertion, 과도한 입력 필터링, 과도한 test double 때문에 검증 없이 통과하는 경로를 찾는다.
- contract 위반에서 의도한 결함 때문에 실패하고 contract를 지킨 구현에서 통과하는지 확인한다.
- 검증 가치와 cost에 따라 code 추적, 실행, 회귀 전후 비교, 격리된 실패 유도·변이(mutation) 검증을 선택한다.
- 실패 원인이 제품 결함인지 test·oracle·환경 오류인지 구분한다.
- test double로 확인한 contract와 실제 연동 증거를 구분해 실제 검증 결과와 미검증 한계를 보고한다.
- test 통과, coverage, 변이 탐지 결과만으로 미검증 contract까지 보장된 것으로 단정하지 않는다.

## Boundaries

- 설계·검증 단독 요청에서는 제품과 test 정본을 수정하지 않는다.
- 변이·실패 유도에 필요한 임시 변경은 허용된 격리 환경에서만 수행하고 즉시 정리한다.
- 구현 요청에서는 허용된 범위의 test·fixture·하네스만 수정하며, 제품 결함 수정·배포나 이해관계자의 최종 인수 승인을 대신하지 않는다.
- 실제 service나 공유 data에 영향을 주는 검증은 명시적으로 허용된 안전한 환경에서만 수행한다.
- 유료 API·클라우드 과금이나 GPU·HPC 등 고부하 연산이 수반되는 test는 기본 suite·CI·Git hook·정기 작업 등 자동 실행 경로에 포함하거나 자동 실행하지 않는다.
- cost·자원 사용 범위가 불명확하면 실행 전에 확인하고, 사용자가 명시적으로 승인한 실행 요청에 한해 별도로 수행한다.
- test 통과를 위해 assertion·기대값·탐지 설정을 약화하거나 실패를 숨기지 않는다.

## References

검증 목적과 SUT 경계에 해당하는 level 자료만 선택해 읽는다. 여러 경계에 걸친 위험이면 해당 level만 조합해 읽고, level 선택만 수행할 때는 모두 skip한다.

- [Unit Testing](references/unit.md): 개별 구현 단위의 독립 동작, 불변식, 입력 경계, local 실패 경로를 다룰 때 읽는다. 컴포넌트·시스템 간 실제 결합이나 인수 기준만 다룰 때는 skip한다.
- [Component Integration Testing](references/component-integration.md): 단일 시스템 내부 컴포넌트 간 실제 interface, 영속성 adapter, 트랜잭션, 내부 data·status 흐름을 다룰 때 읽는다. 고립된 단위 동작, 완성 시스템 전체 흐름, 외부 시스템 연동만 다룰 때는 skip한다.
- [System Testing](references/system.md): 완성된 단일 시스템의 실제 entry point(CLI·API·앱 흐름)와 외부 관찰 가능 시스템 요구사항을 다룰 때 읽는다. 내부 단위·컴포넌트 결합만 다루거나 외부 시스템 간 연동 contract가 핵심일 때는 skip한다.
- [System Integration Testing](references/system-integration.md): 별도 시스템 간 프로토콜, 인증, schema 호환성, 전달 의미, 외부 연동 실패·복구를 다룰 때 읽는다. 단일 시스템 내부 결합이나 고립된 단위 동작만 다룰 때는 skip한다.
- [Acceptance Testing](references/acceptance.md): 사용자·비즈니스 인수 기준과 이해관계자 요구 결과 충족 여부를 다룰 때 읽는다. 인수 목적 없는 일반 기술·로직 test에서는 skip한다.
