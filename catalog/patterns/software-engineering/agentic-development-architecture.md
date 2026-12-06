---
description: Use when designing or evaluating software architecture and repository structure for human and agent comprehension, parallel development, and efficient harnessing.
---

# Agentic Development Architecture

## Goal

인간과 에이전트가 소프트웨어를 쉽게 이해하고, 독립적인 변경을 병렬로 완결하며 안전하게 통합할 수 있는 구조를 지향합니다.

**하네싱(Harnessing)의 효과와 효율을 최적화**하여 필요한 규칙·컨텍스트·도구·검증을 적절한 범위에 정확히 적용하고, 탐색·추론·변경·조정·검증의 총비용을 줄입니다.

## Principles

- **System Integrity:** 개별 작업의 편의나 에이전트 처리량보다 시스템의 정확성, 보안, 정합성, 단순성, 유지보수성과 운영 적합성을 우선합니다. 언어·프레임워크·도구의 유효한 관례를 존중합니다.
- **Semantic Alignment:** 실제 책임과 변경 경계에 탐색·컨텍스트·검증 범위를 가능한 한 맞춥니다. 반대로 물리적 경계나 하네스의 편의를 위해 책임·의존성·불변식을 왜곡하지 않습니다.
- **Net Benefit:** 독립성과 하네싱의 편익이 분할·추상화·규칙·도구의 도입 및 유지 비용보다 큰 구조를 선호합니다. 대표 변경을 기준으로 현 구조 유지, 작은 개선, 경계 재설계를 비교하되 모듈 수나 파일 충돌 감소만으로 독립성을 판단하지 않습니다.

## Patterns

### Cohesive Change Units

함께 바뀌는 정책·데이터·동작은 묶고, 독립적으로 변화하는 책임은 [독립 변경 단위](multi-agent-development-architecture.md)로 분리합니다. 공유 계약과 불변식마다 권위 있는 소유자를 두고, 각 단위가 내부 구현 대신 공개 계약으로 협력하는 형태를 선호합니다.

공유 의미를 함께 결정해야 한다면 억지로 병렬화하기보다 계약의 호환성을 유지하며 전환하거나, 관련 변경을 함께 또는 순차적으로 처리할 수 있습니다.

### Legible and Addressable Structure

[파일·디렉터리의 이름, 배치, 진입점](filesystem-legible-structure.md)에서 책임과 경계, 다음 탐색 지점을 파악할 수 있는 구조를 선호합니다. 제어·데이터 흐름과 의존성은 구조와 공개 접점에서 쉽게 추적할 수 있게 합니다. 같은 역할에는 일관된 관례를 사용하고, [소스·테스트](source-mirrored-test-structure.md)·명세도 서로의 위치를 예측할 수 있게 구성하는 편이 좋습니다.

**경로·glob 기반 하네싱:** 책임과 역할에 따라 작업 범위, 규칙·컨텍스트 로딩, 린트·검증 대상을 정확히 지정하고 공통 설정을 재사용할 수 있는 구조가 유리합니다. 개별 경로 열거, 불필요한 전역 컨텍스트, 중복 지침과 예외를 줄이되, 경로만으로 알 수 없는 의존성과 교차 관심사의 정본은 [범위별 진입점](../context-engineering/directory-context-capsule.md) 등을 통해 찾을 수 있게 합니다.

### Mechanically Enforceable Boundaries

접근 범위·의존성·구조적 제약은 타입 시스템이나 모듈 가시성 같은 언어·도구 자체의 기능으로 위반을 예방하기 쉬운 형태를 선호합니다. 직접 보장하기 어려운 중요한 제약은 커스텀 린트나 아키텍처 테스트로 검증할 수 있게 표현합니다.

[자동 검사](executable-output-checks.md)는 필요한 범위에서 적은 비용으로 실행할 수 있고, 위반 위치와 이유를 알려 에이전트가 스스로 수정·재검증할 수 있을수록 유용합니다. 설계 의도와 전체 품질은 자동 검사만으로 판단하지 않고 리뷰로 보완합니다.

### Independent and Composable Verification

각 변경 단위의 동작과 계약을 독립적으로 검증하고, 여러 단위를 조합할 때는 통합 책임과 검증 지점이 명확한 구조를 선호합니다. 공유 가변 상태나 테스트 fixture로 인한 병렬 검증 충돌을 줄이되, 단위 검증의 성공을 통합 정확성의 증거로 간주하지 않습니다.

## Boundary

특정 아키텍처 방법론, 디렉터리 구조, 도구나 의존성 방향을 고정하지 않습니다. 구체적인 계약, 규칙 로딩 방식, 작업 배정, 실행 환경 격리와 CI gate는 해당 프로젝트와 하네스가 결정합니다.
