---
name: mols-testing-system
description: >-
  Design, implement, or verify tests of a complete system's observable behavior.
  Use for system requirements, full application flows, CLI or API behavior, and end-to-end journeys within the system boundary. Not primarily for inter-system contracts or business acceptance decisions.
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

# System Testing

## Goal

완성된 시스템을 검증 대상으로 삼아 외부에서 관찰 가능한 기능과 시스템 요구사항을 검증한다.

## Playbook

요청된 활동을 수행하기 전에 `mols-testing`을 로드해 공통 기준을 적용한다. 이미 로드했다면 재사용한다.

### Design

- 시스템의 진입점, 명세, 지원 환경과 외부 관찰 가능한 결과를 확인한다. 중요한 사용자·호출자 흐름과 시스템 수준에서만 드러나는 위험을 선택한다.
- 내부 단위 테스트를 전수 반복하지 않는다. 초기화·설정·라우팅·권한·상태 전이·오류 처리 등 실제 전체 시스템에서 결합되는 조건을 중심으로 시나리오를 구성한다.
- 시스템 외부 의존성은 검증하려는 흐름과 계약에 맞춰 실제 구현 또는 대역을 선택한다.

### Implementation

- 실제 시스템 진입점으로 실행하고 사용 환경에서 중요한 설정과 데이터 조건을 보존한다. 실행 전에 대상 빌드·인스턴스와 준비 완료 조건을 확인한다.
- 구현 내부를 우회해 성공을 만들어내지 않는다. 최종 응답·상태·지속된 결과 등 호출자가 의존하는 관찰 지점에서 검증한다.
- 준비·실행·정리의 실패를 구분하고 환경과 테스트 데이터를 격리한다. 비동기 흐름은 임의의 대기 시간보다 제한 시간 내 의미 있는 완료 조건을 관찰한다.

### Verification

- 테스트가 실제 시스템을 시작하거나 이미 준비된 대상에 연결하고 의도한 흐름 전체를 거치는지 확인한다.
- 시나리오의 최종 계약과 중요한 중간 부작용이 검증되는지, 관련 없는 환경 변화로 불안정하게 실패하는지 검토한다.
- 대체한 외부 시스템 및 실제로 검증하지 못한 배포·환경 차이를 구분한다.
