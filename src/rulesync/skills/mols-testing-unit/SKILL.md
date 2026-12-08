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

`mols-testing`의 공통 기준을 로드해 적용한다(이미 로드된 경우 재사용). 로드할 수 없으면 의존성 누락을 명시하고 해당 기준에 의존하는 작업을 보류한다. 요청된 활동의 플레이북을 수행한다.

## Playbook

### Design

- 단위의 입력·출력, 상태 변화, 오류와 관찰 가능한 부작용에서 실패 조건을 도출한다.
- 입력 분할·경계값, 조건 조합, 상태 전이, 속성 검증 중 결함을 잘 구분하는 기법을 선택한다. 서로 다른 계약을 하나의 성공 사례로 대체하지 않는다.
- 단위 밖 의존성은 계약 검증에 필요한 부분만 남긴다. 단위 내부의 단순 협력 객체를 모두 Mock으로 바꾸지 않는다.

### Implementation

- 테스트 대상의 공개되거나 실제 소비되는 동작을 호출한다. 내부 구현을 그대로 따라가는 Fixture와 호출 순서 검증은 계약상 의미가 있을 때만 둔다.
- 입력과 기대 결과의 관계를 드러내고 시간·난수·공유 상태를 통제한다. 의미가 동일한 입력 집합은 기존 프레임워크의 매개변수화 기능을 활용한다.
- 검증 대상 밖 의존성이 격리·결정성·실행 비용을 해칠 때 필요한 계약을 표현하는 Fake·Stub·Mock 등으로 대체한다.

### Verification

- 각 테스트가 독립적인 계약 위반이나 실패 경로를 구분하는지 확인한다.
- 분기 조건 반전, 경계값 오류, 상태 갱신 누락 같은 현실적인 결함에서 assertion이 실패할지 확인한다. 정당한 내부 리팩토링에서 불필요하게 실패하는 테스트도 구분한다.
- 통합 동작을 대역만으로 확인했다면 실제 연동까지 검증됐다고 주장하지 않는다.
