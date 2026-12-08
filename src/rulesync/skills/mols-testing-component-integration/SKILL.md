---
name: mols-testing-component-integration
description: >-
  Design, implement, or verify tests of interactions within one system.
  Use for real component boundaries, persistence adapters, transactions, and internal data or state flow; not for complete system behavior or contracts between separately operated systems.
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

# Component Integration Testing

## Goal

하나의 시스템 안에서 함께 동작하는 컴포넌트 사이의 인터페이스와 데이터·상태 흐름을 검증한다.

## Playbook

요청된 활동을 수행하기 전에 `mols-testing`을 로드해 공통 기준을 적용한다. 이미 로드했다면 재사용한다.

### Design

- 실제 결합 경계와 책임을 파악하고 전달 값·스키마·변환·트랜잭션·상태 전파 중 경계에서만 드러나는 위험을 선택한다.
- 성공 흐름뿐 아니라 일부 처리 실패, 오류 전달, 롤백·재시도·동시성 등 실제 계약에 해당하는 조건을 고려한다.
- 외부 시스템을 대체하더라도 검증하려는 내부 결합 자체는 대체하지 않는다. DB 엔진 동작이 중요하면 해당 엔진의 의미를 보존할 환경을 선택한다.

### Implementation

- 실제 연결된 컴포넌트와 필요한 런타임 구성을 사용하고, 경계에서 발생한 데이터·상태를 관찰한다.
- 테스트 데이터의 생성과 정리 범위를 격리한다. 공유 환경에서는 테스트 간 순서·잔류 상태에 의존하지 않는다.
- 실패를 유도할 때 검증하려는 결합 경계를 우회하지 않고 참여 컴포넌트의 오류나 경계 밖 실패를 실제 조건에 맞게 재현한다.

### Verification

- 호출·저장·변환·트랜잭션이 실제 결합 경계를 통과하는지 확인한다. 대역 호출 자체만 확인하는 테스트를 통합 증거로 해석하지 않는다.
- 인터페이스 불일치, 데이터 유실, 일부 처리 실패 등 해당 경계의 결함이 결과에 드러나는지 확인한다. 커밋·롤백이 계약이면 반환값뿐 아니라 해당 트랜잭션 이후의 관찰 가능한 데이터 상태도 확인한다.
- 실행 환경이 실제 사용 환경의 의미와 다르면 보장할 수 없는 계약을 구분한다.
