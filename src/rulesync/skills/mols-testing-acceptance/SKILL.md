---
name: mols-testing-acceptance
description: >-
  Design, implement, or verify tests against user and business acceptance criteria.
  Use for acceptance examples and stakeholder outcomes tied to acceptance criteria. Not for routine business-logic tests without an acceptance objective or final stakeholder sign-off.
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

# Acceptance Testing

## Goal

사용자·비즈니스의 인수 기준을 충족하는지 검증한다. 인수 기준을 신뢰성 있게 관찰하는 경계에서 검증한다.

`mols-testing`의 공통 기준을 로드해 적용한다(이미 로드된 경우 재사용). 로드할 수 없으면 의존성 누락을 명시하고 해당 기준에 의존하는 작업을 보류한다. 요청된 활동의 플레이북을 수행한다.

## Boundaries

- 이해관계자의 승인·인수 결정을 대신하지 않는다.

## Playbook

### Design

- 승인된 인수 기준, 비즈니스 규칙, 이해관계자의 목표와 실제 업무 흐름을 식별한다. 불명확한 기준을 임의로 확정하지 않는다.
- 대표 사례, 중요한 예외, 실패 시나리오의 기대 결과를 도메인 언어로 정한다.
- 인수 기준을 관찰할 수 있는 충분한 레벨을 선택한다. 사용자 흐름 전체가 요구사항인 경우에는 그 흐름을 보존한다.

### Implementation

- 실제 인수 기준을 나타내는 테스트 데이터와 시나리오를 구성하고, 이해관계자가 의미를 파악할 수 있는 관찰 가능한 결과를 검사한다.
- 테스트 편의 때문에 중요한 업무 절차·권한·결과를 우회하지 않는다. 기존 도메인 테스트 하네스를 활용한다.
- 자동화하기 어려운 인수 조건은 사람이 확인해야 하는 항목으로 구분한다.

### Verification

- 각 중요 인수 기준과 테스트 조건·기대 결과를 대조한다. 정상 경로만 통과해도 인수 기준 전체가 충족됐다고 보지 않는다.
- 테스트 환경과 데이터가 실제 업무 조건의 중요한 의미를 보존하는지 확인한다.
- 검증된 기준과 미검증 기준, 사람의 판단이 필요한 항목을 구분한다.
