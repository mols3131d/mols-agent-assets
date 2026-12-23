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

- 실제 사용·변경·실패 시나리오에서 필요 품질·제약 파악하라. 특정 아키텍처 스타일·디렉터리 구조·기술 스택 전제하지 마라.
- 입증된 필요에 비례해 구조 선택하라. 예상만으로 계층·확장 지점 추가하지 마라.
- 함께 이해·변경할 책임 모아라. 경계별 데이터·상태 소유자와 불변식 준수 주체 정하라.
- 자주 바뀌는 구현은 경계 안에 둬라. 소비자에게 필요한 계약·부수 효과 드러내라.
- 정적 의존성, 런타임 제어·데이터 흐름, 정책·상태 공유로 생기는 결합 구분하라. 의존 방향·조합 지점 명시하라. 불필요한 순환·간접 참조·공유 가변 상태 줄여라.
- 이름·파일 배치·공개 진입점으로 동작 추적 가능하게 하라. 함께 바뀌는 코드 모으되 공유 규칙 복제하지 마라.
- 독립적으로 바뀌는 부분은 따로 변경·검증 가능하게 하라. 단일 결정을 여러 경계로 나눌 때 변경 비용 증가 여부 확인하라.
- 시스템 전반 용어·설계 관례 일관되게 유지하라. 국소 개선이 전체 복잡성·결합에 미치는 영향 비교하라.
- 발생 가능성·영향 큰 변화에 대비하라. 불확실한 결정은 가능하면 유예하거나 되돌릴 수 있게 하라.
- 실제 요구·동작·제약과 검증 결과로 대안별 편익·비용·위험 비교하라. 파일 수·중복량만으로 구조 품질 판단하지 마라.
- 중요 계약·불변식·의존 제약은 타입·모듈 경계·정적 분석·테스트 등으로 검증 가능하게 하라. 문서·경로 배치만으로 준수 단정하지 마라.

## Boundaries

- 사용자 요구와 프로젝트·언어·프레임워크·런타임 계약 우선하라.
- 탐색·협업 비용 줄이려 정확성·보안·데이터 정합성·운영 품질 희생하지 마라.
- 설계안·계획만 요청받으면 결정 근거·검증 방안 제시하고 멈춰라. 구현·계약 변경은 요청이 허용한 범위로 제한하라.

## References

원칙만 요청받으면 아래 자료 생략하라.

- [Design](references/design.md) — 새 시스템 설계하거나 기존 시스템 목표 구조 정할 때 읽어라.
- [Refactoring](references/refactoring.md) — 기존 동작·계약 보존하며 구조 개선할 때 읽어라.

목표 구조·단계적 전환 함께 요청받으면 설계 결정 중 계약 변경 부분 구분하라. 계약 보존 전환 단계에만 리팩토링 기준 적용하라.
