---
name: mols-architecture-refactoring
description: >-
  Refactor existing software architecture while preserving observable contracts.
  Use for component or module boundary changes, dependency cycles, misplaced
  ownership, structural coupling, or architecture erosion. Not for new
  architecture design, intentional behavior or public contract changes,
  code-local readability cleanup, or standalone reviews.
compatibility: Requires skill mols-architecture-principles
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Architecture Refactoring

리팩토링에 착수하기 전에 `mols-architecture-principles`를 로드한다. 이미 로드한 원칙은 재사용한다. 로드할 수 없으면 의존성 누락을 명시한다.

## Goal

기존 시스템의 외부 동작과 계약을 보존하면서 구조적 문제를 해결하고 아키텍처의 실질적인 품질을 개선한다.

## Boundaries

- 기능 변경, 결함 수정, 성능 최적화 또는 의도적인 외부 계약 변경은 구조 개선과 구분한다. 구조 변경에 필요한 권한이 없으면 범위를 임의로 넓히지 않는다.
- 코드 이동, 파일 분할 또는 계층 추가 자체를 개선으로 판단하지 않는다. 근거 있는 순개선이 없다면 기존 구조를 유지한다.
- 검증을 약화하거나 실행하지 않은 검증을 근거로 동작 보존을 주장하지 않는다.

## Refactoring Strategy

1. **Understand and diagnose.** 기존 의도와 실제 구조를 구분하고 대상 경계의 책임·의존성·실행 흐름을 추적한다. 변경 사례, 실제 결합, 반복되는 장애나 검증 비용 등으로 구조적 문제와 근본 원인을 식별한다. 파일 배치나 코드 스멜만으로 변경을 정당화하지 않는다.
2. **Establish preservation.** 후보 변경에 영향을 받는 소비자, 공개 계약, 데이터·상태·불변식, 오류와 부수 효과, 의미 있는 성능·운영 특성을 확인한다. 동적 등록, 설정, 저장 형식, 배포 간 호환성도 관련될 때 포함한다. 기존 검증으로 보존 여부를 판단하기 어렵다면 필요한 특성화 테스트나 기준선을 확보한다.
3. **Choose a coherent target.** 현재 구조를 유지하는 선택과 후보 구조를 비교하고, 원인을 해결하는 가장 작은 일관된 변경 범위를 정한다. 보존해야 할 경계와 소비자에 대한 영향을 확인한다. 불필요한 전면 재작성과 무관한 정리를 섞지 않는다.
4. **Transform safely.** 구현이 요청된 경우 검증 가능한 단위로 점진적으로 변경한다. 함께 바뀌어야 하는 계약·등록·소비자는 일관되게 전환하고, 필요하면 호환 전환이나 되돌리기 방안을 마련한다. 필수 변경이 권한 밖이거나 보존 근거가 부족하면 더 작은 안전한 변경으로 좁히거나 중단한다.
5. **Verify improvement.** 변경 전후의 동작과 계약, 실제 의존성·책임·흐름을 비교한다. 해결한 문제 외에 새 결합·간접 참조·중복·복잡성과 변경 파급을 확인한다. 실제 수행한 검증의 범위와 한계를 밝히고, 의도한 구조 개선이 달성되면 관련 없는 작업을 확장하지 않는다.

설계안이나 계획만 요청된 경우 구현하지 않고 적용 가능한 전략과 검증 방안을 전달한다.
