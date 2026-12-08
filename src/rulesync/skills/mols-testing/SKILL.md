---
name: mols-testing
description: >-
  Choose a software test level and apply shared test-quality criteria.
  Use for cross-level test planning, test design, implementation, and verification
  as common context for level-specific skills. For a known level, use the
  corresponding level-specific skill with this common context.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Mols Testing

## Goal

검증하려는 위험과 경계에 맞는 테스트를 선택하고, 설계·구현·검증에서 테스트의 신뢰성을 유지한다.

## Principles

- 현재 구현보다 명시적 요구사항·계약·불변식을 Test Basis로 삼는다. 기준이 없거나 상충하면 기대 결과를 추측으로 확정하지 않는다.
- 위험을 충분히 관찰할 수 있는 가장 작은 경제적 경계를 선택한다. 다른 레벨에서만 드러나는 위험이나 의미 있는 독립 증거는 중복으로 간주하지 않는다.
- 관찰 가능한 동작을 우선 검증한다. 호출 횟수·순서·내부 상태는 실제 계약이나 위험일 때만 검증 대상으로 삼는다.
- 기대 결과(Test Oracle)는 검증 대상의 알고리즘이나 현재 출력을 무비판적으로 복제하지 않는다. 독립적인 규칙, 계산, 명세, 관찰 가능한 불변식을 활용한다.
- 실제 의존성과 Fake·Stub·Mock 등 테스트 대역을 검증 목적, 계약 충실도, 격리, 결정성 및 비용에 맞게 선택한다. 대역은 검증에 필요한 계약을 충실히 표현하고 검증하려는 동작이나 상호작용을 대신하지 않는다.
- 기존 하네스와 유효한 검증 증거를 재사용하고, 커버리지·테스트 수·레벨 비율을 품질 목표로 삼지 않는다.

## Boundaries

- 설계·검증 요청에서는 제품과 테스트의 정본을 변경하지 않는다. 변이·실패 유도에 필요한 임시 변경은 허용된 격리 환경에서 수행하고 정리한다. 구현 요청에서만 허용된 테스트 파일을 변경한다.
- 실제 서비스나 공유 데이터에 영향을 주는 검증은 명시적으로 허용된 안전한 환경에서만 수행한다.
- 유료 API·클라우드 사용료, 고성능·고부하 컴퓨팅(GPU·HPC 등)이 수반되는 테스트는 기본 테스트 스위트·CI·Git Hook·정기 작업 등 자동 실행 경로에 포함하거나 자동 실행하지 않는다. 비용·자원 사용 범위가 불명확하면 실행 전에 확인하고, 사용자가 명시적으로 승인한 실행 요청에 한해 별도로 수행한다.
- 테스트 통과를 위해 assertion·기대값·테스트 탐지 설정을 약화하거나 실패를 숨기지 않는다.

## Level Selection

| Level | 검증하려는 경계 |
| --- | --- |
| Unit | 개별 구현 단위의 동작 |
| Component Integration | 시스템 내부 컴포넌트 사이의 실제 상호작용 |
| System | 완성된 시스템의 외부 관찰 가능 동작 |
| System Integration | 별도 시스템 사이의 상호작용 |
| Acceptance | 사용자·비즈니스 인수 기준 |

레벨은 테스트 파일 위치, 프로세스 수, 사용 도구가 아니라 검증 목적과 System Under Test의 경계로 판단한다. Acceptance는 항상 전체 시스템을 실행해야 하는 별도의 상위 경계가 아니다. E2E는 흐름을 관통하는 전략이며 고정된 레벨을 뜻하지 않는다.

레벨 선택이 필요하면 검증 목적과 경계에 맞는 `mols-testing-<level>`을 선택한다. 사용자가 지정한 경계에서 위험을 관찰할 수 없다면 이유와 필요한 추가 검증을 구분한다.

## Common Decisions

요청된 활동에 해당하는 플레이북을 수행한다.

### Design

Test Basis, 기존 검증, 중요한 실패 조건과 관찰 지점을 대조해 테스트 조건을 선택한다. 단일 사례, 경계값, 속성, 상태 전이, 시나리오, 비교 검증 등은 위험에 맞게 고른다. 간단한 작업에 별도 설계 문서를 강제하지 않는다.

### Implementation

기존 프레임워크·Fixture·환경을 활용한다. 상태·시간·난수·동시성·환경을 필요한 만큼 통제하고 실행 비용과 유지보수성을 고려해 의미 있는 단위로 테스트를 구성한다.

### Verification

Test Basis와 기존 테스트를 대조해 검증되지 않은 중요한 동작과 위험을 확인한다. 테스트가 실제로 수집·실행되는지, 올바른 기대 결과를 검사하는지, 중요한 계약 위반에서 실패하고 계약을 보존한 구현에서 통과하는지 확인한다. 필요한 경우 실행, 코드 추적, 변경 전후 비교, 격리된 환경에서 제한적인 실패 유도나 변이 검증을 활용한다.

실패 원인이 제품 결함인지 테스트 오류인지 구분하고, 실제 수행한 검증과 미검증 한계를 보고한다. 대역으로 확인한 계약과 실제 연동 증거를 구분하며 테스트 통과·커버리지·변이 탐지 결과만으로 미검증 계약까지 보장하지 않는다.

