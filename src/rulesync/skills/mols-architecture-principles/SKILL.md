---
name: mols-architecture-principles
description: >-
  Provide shared software architecture decision principles. Load when explicitly
  requested or required by an architecture skill; not a design or refactoring
  workflow.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Architecture Principles

## Goal

요구사항과 제약에 적합하고 이해·변경·검증하기 쉬운 아키텍처를 판단한다.

## Principles

- **Fitness for purpose:** 해결할 문제, 품질 속성, 제약과 실제 사용·변경 시나리오로부터 구조를 도출한다. 특정 방법론·패턴 적용 자체를 목표로 삼지 않는다.
- **Simplicity and proportionality:** 본질적 복잡성과 부수적 복잡성을 구분한다. 입증된 필요에 비례하는 구조를 선택하고 추측성 추상화·확장 지점·계층을 피한다.
- **Modularity and ownership:** 관심사를 분리하고 함께 이해·변경되는 책임을 모은다. 높은 응집도, 낮은 결합도, 명확한 책임과 불변식·데이터·상태의 소유권을 지향한다.
- **Information hiding:** 변화하기 쉬운 설계 결정과 구현 세부 사항은 적절한 경계 안에 두고 소비자에게 필요한 계약과 효과를 드러낸다.
- **Dependency clarity:** 정적 코드 의존성, 런타임 제어·데이터 흐름, 공유 정책·상태에 따른 의미적 결합을 구분한다. 의존 방향과 조합 지점을 명확히 하고 불필요한 순환·간접 참조·공유 가변 상태를 줄인다.
- **Legibility and locality:** 이름, 파일 시스템, 공개 진입점과 명시적인 관계를 통해 필요한 코드와 동작을 찾고 추적하기 쉽게 한다. 관련 동작과 변경을 지역화하되 책임을 혼합하거나 공유 지식을 복제하지 않는다.
- **Independent change:** 명확한 계약과 경계로 독립적인 변경·검증·병렬 작업을 용이하게 한다. 실제로 함께 결정해야 하는 책임을 억지로 분리하지 않는다.
- **Conceptual integrity:** 시스템 전체에서 의미와 설계 관례의 일관성을 유지한다. 국소적인 개선으로 전체 복잡성·결합·변경 비용이 증가하지 않게 한다.
- **Evolvability:** 발생 가능성과 영향이 큰 변화에 대비하고, 불확실한 결정은 가능하면 되돌리거나 유예할 수 있게 한다.
- **Evidence and trade-offs:** 원칙은 절대적인 법칙이 아니다. 실제 요구·동작·제약과 검증 결과를 바탕으로 대안의 편익, 비용, 위험을 비교한다. 파일 수나 중복량 같은 단일 지표로 구조의 품질을 단정하지 않는다.
- **Verifiability:** 중요한 계약·불변식·아키텍처 제약은 타입, 모듈 경계, 정적 분석, 테스트 등 적합한 수단으로 검증할 수 있게 한다. 자연어 지침이나 경로 배치만으로 준수가 보장된다고 가정하지 않는다.

## Boundaries

- 정확성, 보안, 데이터 정합성과 요구되는 운영 품질을 탐색·컨텍스트·병렬 작업 비용 절감과 맞바꾸지 않는다.
- 사용자 요구, 프로젝트 제약, 언어·프레임워크·런타임 계약에 맞춰 원칙을 적용한다. 특정 디렉터리 구조, 아키텍처 스타일, 기술 스택 또는 도구를 강제하지 않는다.
