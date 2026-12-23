---
name: mols-architecture
description: >-
  Design or refactor software architecture and explain architectural principles.
  Use for system, component, or module boundaries, ownership, interfaces,
  dependency cycles, data flow, and structural trade-offs. Covers target
  architectures and behavior-preserving restructuring.
  Skip local code cleanup, object or policy design within an established
  boundary, and standalone reviews.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Software Architecture

## Principles

- 실제 사용·변경·실패 시나리오에서 필요한 품질과 제약을 파악한다. 특정 아키텍처 스타일, 디렉터리 구조, 기술 스택을 전제하지 않는다.
- 입증된 필요에 비례해 구조를 선택한다. 예상만으로 계층이나 확장 지점을 추가하지 않는다.
- 함께 이해하고 변경해야 하는 책임을 모은다. 각 경계에서 데이터·상태의 소유자와 불변식을 지킬 주체를 정한다.
- 자주 바뀌는 구현은 경계 안에 둔다. 소비자에게 필요한 계약과 부수 효과를 드러낸다.
- 정적 의존성, 런타임 제어·데이터 흐름, 정책·상태 공유로 생기는 결합을 구분한다. 의존 방향과 조합 지점을 명시한다. 불필요한 순환·간접 참조·공유 가변 상태를 줄인다.
- 이름, 파일 배치, 공개 진입점으로 동작을 추적할 수 있게 한다. 함께 바뀌는 코드를 모으되 공유 규칙을 여러 곳에 복제하지 않는다.
- 독립적으로 바뀌는 부분은 따로 변경하고 검증할 수 있게 한다. 하나의 결정을 여러 경계로 나누면 변경 비용이 커지는지 확인한다.
- 시스템 전반의 용어와 설계 관례를 일관되게 유지한다. 국소적인 개선이 전체 복잡성과 결합에 미치는 영향을 비교한다.
- 발생 가능성과 영향이 큰 변화에 대비한다. 불확실한 결정은 가능하면 유예하거나 되돌릴 수 있게 한다.
- 실제 요구, 동작, 제약과 검증 결과로 대안의 편익·비용·위험을 비교한다. 파일 수나 중복량만으로 구조의 품질을 판단하지 않는다.
- 중요한 계약·불변식·의존 제약은 타입, 모듈 경계, 정적 분석, 테스트 등으로 검증할 수 있게 한다. 문서나 경로 배치만으로 준수를 단정하지 않는다.

## Boundaries

- 사용자 요구와 프로젝트·언어·프레임워크·런타임 계약을 우선한다.
- 탐색·협업 비용을 줄이려고 정확성, 보안, 데이터 정합성, 운영 품질을 희생하지 않는다.
- 설계안이나 계획만 요청받으면 결정 근거와 검증 방안을 제시하고 멈춘다. 구현과 계약 변경은 요청이 허용한 범위로 제한한다.

## References

원칙만 요청받으면 아래 자료를 생략한다.

- [Design](references/design.md) — 새 시스템을 설계하거나 기존 시스템의 목표 구조를 정할 때 읽는다.
- [Refactoring](references/refactoring.md) — 기존 동작과 계약을 보존하며 구조를 개선할 때 읽는다.

목표 구조와 단계적 전환을 함께 요청받으면 설계 결정 중 계약이 바뀌는 부분을 구분한다. 계약을 보존하는 전환 단계에만 리팩토링 기준을 적용한다.
