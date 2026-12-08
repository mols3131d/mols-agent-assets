---
name: mols-testing-system-integration
description: >-
  Design, implement, or verify integration tests across distinct system boundaries.
  Use for inter-system protocols, schemas, compatibility, delivery semantics, external dependencies, and failure recovery. Not for internal component wiring alone.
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

# System Integration Testing

## Goal

별도 시스템 간 실제 상호작용과 계약 충족을 검증한다. 프로세스 분리 여부만으로 레벨을 정하지 않는다.

## Playbook

요청된 활동을 수행하기 전에 `mols-testing`을 로드해 공통 기준을 적용한다. 이미 로드했다면 재사용한다.

### Design

- 참여 시스템, 계약의 정본, 지원 버전, 프로토콜·인증·스키마·전달 의미를 파악한다.
- 정상 교환뿐 아니라 해당 계약에 중요한 타임아웃, 재시도, 중복 전달, 순서, 부분 실패, 호환성 및 복구를 검토한다.
- 소비자·제공자 계약 검사와 실제 연동 검증이 각각 증명하는 범위를 구분한다. 실제 연동이 필요한 위험을 대역만으로 설계하지 않는다.

### Implementation

- 검증할 시스템 간 경계에 맞춰 실제 연동 환경이나 계약을 충실히 표현하는 테스트 환경을 사용한다. 대역으로 정상·실패 응답을 재현할 수 있으며, 실제 상호 운용성 검증과 구분한다.
- 요청·응답뿐 아니라 전달된 데이터, 지속 상태, 중복 처리·실패 결과를 계약에 맞게 관찰한다.
- 위험에 따라 테스트 계정, 격리된 데이터, 샌드박스 등 적합한 환경을 사용하고 의도하지 않은 실제 트랜잭션이나 공유 상태 변경을 피한다. 재시도와 비동기 처리는 의미 있는 완료·실패 조건으로 검증한다.

### Verification

- 실제 참여 시스템, 버전, 경계와 대역의 적용 범위를 확인한다. 대역의 계약이 지원하는 제공자 버전과 어긋날 위험은 현재 계약의 정본이나 유효한 연동 증거와 대조한다.
- 계약 불일치와 실패·복구 시나리오의 실질적인 영향을 검증하는지 확인한다. 환경이 없는 경우 대역·계약 검사 결과를 실제 상호 운용성의 증거로 확대하지 않는다.
- 실패가 대상 시스템, 연동 계약, 테스트 환경 중 어디에서 발생했는지 구분한다.
