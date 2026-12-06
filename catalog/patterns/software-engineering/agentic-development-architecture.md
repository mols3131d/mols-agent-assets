---
description: Use when designing or evaluating software and repository architecture for human and agent comprehension, parallel development, and effective, efficient harnessing.
---

# Agentic Development Architecture

## Goal

인간과 에이전트가 소프트웨어를 쉽게 이해하고, 독립적인 변경을 병렬로 완결하며, 안전하게 통합할 수 있는 구조를 지향합니다. **하네싱(Harnessing)의 효과와 효율을 최적화**하여 필요한 규칙·context·도구·검증을 적절한 범위에 정확히 적용하고, 탐색·추론·변경·조정·검증의 총비용을 줄입니다.

## Principles

- **System Integrity:** 개별 작업의 편의나 agent throughput보다 시스템 전체의 정확성, 보안, 정합성, 단순성, 유지보수성과 운영 적합성을 우선합니다. 유효한 language·framework·tooling convention을 존중합니다.
- **Semantic Alignment:** 소프트웨어의 책임과 변경 경계에 탐색·context·검증 범위를 가능한 한 정렬합니다. 물리적 경계나 하네스의 편의가 실제 책임, 의존성, 불변식을 결정하지 않습니다.
- **Net Benefit:** 독립성과 하네싱의 편익이 추가적인 분할·추상화·규칙·도구의 도입 및 유지 비용을 정당화하는 구조를 선호합니다. 대표 변경을 기준으로 현 구조 유지, 작은 개선, 경계 재설계를 비교하며, 모듈 수나 파일 충돌 감소만으로 독립성을 판단하지 않습니다.

## Patterns

### Cohesive Change Units

함께 변경되는 정책·데이터·동작은 응집시키고 독립적으로 진화하는 책임은 분리합니다. 공유 계약과 불변식에는 권위 있는 소유자를 두며, 다른 단위는 내부 구현이 아닌 공개 계약을 통해 협력하는 형태를 선호합니다.

공유 의미를 함께 결정해야 하는 변경은 억지로 병렬화하지 않고 계약의 호환 전환이나 결합·순차 변경을 고려합니다. [Multi-Agent Development Architecture](multi-agent-development-architecture.md)

### Legible and Addressable Structure

이름·배치·진입점이 책임, 경계, 다음 탐색 지점을 드러내고 동등한 역할에는 일관된 구조적 관례를 사용하는 형태를 선호합니다. 제어·데이터 흐름과 의존성은 구조 및 공개 접점에서 쉽게 추적할 수 있어야 하며, source·test·spec 사이에도 예측 가능한 대응 관계를 고려합니다. [Filesystem-Legible Structure](filesystem-legible-structure.md) · [Source-Mirrored Test Structure](source-mirrored-test-structure.md)

이러한 구조는 path·glob 등으로 책임과 역할에 따른 작업 범위, 규칙, context, lint·검증 대상을 정확히 지정하고 공통 설정을 재사용할 수 있게 합니다. 개별 경로의 열거, 불필요한 전역 context, 중복 지침과 예외를 줄이되, 경로만으로 드러나지 않는 의존성과 교차 관심사의 정본도 발견할 수 있는 접점을 둡니다. [Directory Context Capsule](../context-engineering/directory-context-capsule.md)

### Mechanically Enforceable Boundaries

접근 범위, 의존성, 구조적 제약은 type system·module visibility 등 native mechanism으로 예방하기 쉬운 형태를 선호합니다. 직접 보장하기 어려운 중요한 제약은 custom lint·architecture test 등으로 검증할 수 있도록 표현합니다.

검사는 관련 범위에서 적은 비용으로 실행할 수 있고, 위반 위치와 이유를 드러내 에이전트의 자체 수정·재검증을 지원할수록 유용합니다. 기계적 판정의 한계를 인정하고 의미적 설계와 전체 품질에 대한 판단은 review로 보완합니다. [Executable Output Checks](executable-output-checks.md)

### Independent and Composable Verification

각 변경 단위의 동작과 계약을 독립적으로 검증할 수 있고, 여러 단위의 조합에는 명확한 통합 책임과 검증 지점이 있는 구조를 선호합니다. 공유 mutable state나 fixture로 인한 병렬 검증 충돌을 줄이되, 단위 검증의 성공을 통합 정확성의 증거로 간주하지 않습니다.

## Boundary

이 패턴은 목표·판단 기준·재사용 가능한 설계 형태를 제시하며, 특정 아키텍처 방법론, layout, 도구나 의존성 방향을 고정하지 않습니다. 구체적인 계약과 규칙 로딩 방식, 작업 배정, 실행 환경 격리, CI gate는 해당 project와 harness가 소유합니다.
