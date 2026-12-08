---
name: mols-testing-unit
description: >-
  Design, implement, or verify unit tests for an individual code unit.
  Use for isolated behavior, invariants, input boundaries, state transitions, and local failure paths. Not for testing real interactions between independently relevant components.
compatibility: Requires skill mols-testing
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Unit Testing

## Goal

개별 구현 단위의 계약과 불변식을 검증한다. 단위는 함수나 클래스의 개수보다 하나의 독립적인 동작 경계로 정한다.

## Playbook

요청된 활동을 수행하기 전에 `mols-testing`을 로드해 공통 기준을 적용한다. 이미 로드했다면 재사용한다.

### Design

- 단위의 입력·출력, 상태 변화, 오류와 관찰 가능한 부작용에서 실패 조건을 도출한다.
- 입력 분할·경계값, 조건 조합, 상태 전이, 속성 검증 중 결함을 잘 구분하는 기법을 선택한다. 넓은 입력 공간에서 공통 불변식이 성립해야 한다면 속성 검증을 고려하고 구체적인 회귀 사례도 보존한다.
- 검증할 단위의 동작 경계와 제어할 협력 객체·의존성을 식별한다.

### Implementation

- 테스트 대상의 공개되거나 실제 소비되는 동작을 호출한다. 내부 구현을 그대로 따라가는 Fixture와 호출 순서 검증은 계약상 의미가 있을 때만 둔다.
- 입력과 기대 결과의 관계를 드러낸다. 의미가 동일한 입력 집합은 기존 프레임워크의 매개변수화 기능을 활용하고, 입력을 생성하는 테스트는 유의미한 입력을 실제로 생성하며 실패한 입력을 재현할 수 있게 한다.
- 협력 객체의 응답과 실패 조건을 재현하는 데 실제 구현이나 Fake·Stub·Mock을 활용한다. 상호작용 자체가 계약이면 해당 상호작용을 검증한다.

### Verification

- 각 테스트가 독립적인 계약 위반이나 실패 경로를 구분하는지 확인한다.
- 분기 조건 반전, 경계값 오류, 상태 갱신 누락 같은 현실적인 결함에서 assertion이 실패할지 확인한다. 정당한 내부 리팩토링에서 불필요하게 실패하는 테스트도 구분한다.
