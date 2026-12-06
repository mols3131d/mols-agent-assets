---
description: Use when designing or evaluating software and repository architecture for human and agent comprehension, parallel development, and effective, efficient harnessing through scoped context and mechanical enforcement.
---

# Agentic Development Architecture

인간과 에이전트가 소프트웨어를 쉽게 이해하고, 작은 범위에서 독립적으로 변경·검증하며, 안전하게 통합할 수 있도록 설계하는 아키텍처 패턴입니다. Software architecture와 repository structure를 agentic development의 기반으로 함께 봅니다.

## Goal

정확성, 단순성, 유지보수성, 운영 적합성을 보존하면서 인간과 에이전트의 탐색·이해·추론·조정·변경·검증 비용을 줄입니다. 독립적인 변경은 병렬로 완결하고, 결합이 필요한 변경은 명확한 경계에서 조정하며, 통합 후에도 시스템의 계약과 불변식이 유지되는 상태를 지향합니다.

또한 **하네싱(Harnessing)의 효과와 효율을 최적화할 수 있는 구조**를 지향합니다. 작업에 필요한 규칙·context·도구·검증을 적절한 범위에 정확하고 낮은 비용으로 적용할 수 있게 합니다.

## Principles

- **Legibility:** 인간과 에이전트가 책임, 경계, 의존성, 제어·데이터 흐름과 변경 영향 범위를 쉽게 파악할 수 있는 구조를 선호합니다.
- **Locality:** 함께 이해하고 변경해야 하는 것은 응집시키고, 독립적으로 진화할 수 있는 것은 분리합니다. 작업에 필요한 context와 변경 범위를 작게 유지하되 관련 계약을 누락하지 않습니다.
- **Ownership:** 책임, 정책, 데이터, 계약과 불변식의 권위 있는 소유자를 명확히 합니다. 내부 구현은 은닉하고 경계 간 상호작용은 명시적인 계약으로 표현합니다.
- **Predictability:** 같은 책임에는 일관된 구조와 naming convention을 선호합니다. 구조만으로 탐색 경로와 적용 가능한 제약을 합리적으로 예측할 수 있게 합니다.
- **Parallelizability:** 독립적인 이해·구현·검증·통합을 가능하게 하고 불필요한 공유 변경과 조정을 줄입니다. 의미적 결합이나 공유 불변식을 병렬성을 위해 훼손하지 않습니다.
- **Harnessability:** 책임과 제약의 경계를 하네스가 쉽게 식별하고 활용할 수 있는 구조를 선호합니다. 적은 규칙·도구 설정과 예외로 필요한 범위를 정확히 다룰 수 있게 하되, 하네스의 편의를 위해 소프트웨어 구조를 왜곡하지 않습니다.
- **Mechanical Enforceability:** 중요한 구조적 제약과 불변식은 가능한 한 기계적으로 예방하거나 검증할 수 있게 설계합니다. 맥락과 의도에 대한 판단은 인간과 에이전트의 review에 남깁니다.
- **System-wide Simplicity:** 개별 작업의 편의나 agent throughput보다 시스템 전체의 정확성과 총 변경 비용을 우선합니다. 유효한 language·framework·tooling convention을 존중하고 불필요한 분할, 추상화, 중복을 피합니다.

## Patterns

다음은 원칙을 실현하기 위한 재사용 가능한 설계 형태이며 고정 layout이나 의무적인 구현 방식이 아닙니다.

### Cohesive Change Units

변경 이유와 책임을 기준으로 독립 변경 단위를 구성합니다. 관련 모델, 규칙, 실행 로직, 검증을 한 경계 안에 두거나 예측 가능한 경로로 연결합니다. 경계 사이에서는 공개 계약을 사용하고 내부 구현에 대한 의존과 공동 수정 지점을 줄입니다.

공유 상태와 불변식의 소유권은 유지합니다. 계약이 안정적인 작업은 독립적으로 진행할 수 있지만, 공유 의미를 함께 결정해야 하는 변경에는 호환 전환이나 결합·순차 변경이 더 적합할 수 있습니다.

### Predictable Structural Conventions

의미 있는 책임과 역할을 file·directory의 이름과 배치에 드러내고, 동등한 책임에는 일관된 구성 관례를 적용합니다. Source, test, spec 등 관련 surface 사이에도 예측 가능한 대응 관계를 선호합니다.

구조는 인간의 탐색뿐 아니라 path·glob 기반의 작업 범위 지정, 규칙 적용, context routing, lint 범위 지정과 변경 영향 분석에도 활용될 수 있습니다. 같은 책임이나 제약을 가진 영역에 공통 규칙을 적용하기 쉽고, 개별 경로 열거와 예외 관리가 적은 형태를 선호합니다. 단, filesystem의 모양을 맞추기 위해 자연스러운 책임 경계나 ecosystem convention을 왜곡하지 않습니다.

### Scope-local Context

각 변경 단위에서 필요한 개념, 계약, 지침과 검증 경로를 쉽게 발견할 수 있게 합니다. 전역 context에는 전역 책임을, local context에는 해당 scope의 고유한 책임과 제약을 둡니다. 이미 코드·타입·스키마·테스트가 소유하는 정보를 별도 문서에 중복할 필요는 없습니다.

Path·glob 등으로 필요한 규칙과 context를 선택적으로 로드할 수 있는 구조를 선호하되, 경로만으로 알 수 없는 semantic dependency와 교차 관심사에 대한 context도 발견할 수 있어야 합니다. 실제 loading과 적용 범위는 harness의 계약에 따릅니다.

### Enforceable Boundaries and Fast Feedback

접근 범위, 의존성 방향, 순환 금지 등 중요한 구조적 제약을 명확히 표현하고 검증할 수 있는 구조를 선호합니다. Type system과 module visibility 같은 native mechanism을 우선 고려하고, 부족한 부분은 custom lint나 architecture test 등의 executable check로 보완할 수 있습니다.

일관된 구조와 명확한 경계를 활용해 lint·검증 규칙을 범위별로 지정하고 일반화할 수 있게 합니다. 에이전트가 관련 검사를 적은 비용으로 실행하고 위반 위치와 이유를 파악하여 스스로 수정·재검증할 수 있는 feedback surface를 선호합니다. 구문이나 경로 검사만으로 의미적 correctness까지 보장한다고 보지 않습니다.

### Independent Verification and Explicit Integration

각 변경 단위는 관련 동작과 계약을 독립적으로 검증할 수 있고, 여러 변경의 조합에는 명확한 통합 책임과 검증 지점이 있는 형태를 선호합니다. 병렬 실행을 방해하는 공유 mutable state와 test fixture의 충돌을 줄이되 실제 통합 동작과 정합성 검증을 생략하지 않습니다.

## Evaluation

구조 후보는 대표적인 변경을 기준으로 비교합니다.

- 필요한 context와 소유 경계를 얼마나 쉽게 찾고 이해할 수 있는가?
- 관련 없는 코드·공유 파일·공개 계약의 수정 없이 변경을 완결할 수 있는가?
- 서로 다른 변경의 의존성과 충돌 가능성을 미리 파악하고 독립적으로 검증할 수 있는가?
- 필요한 규칙·context·검증 도구를 정확한 scope에 적은 설정과 예외로 적용할 수 있는가?
- 중요한 제약과 계약을 신뢰할 수 있는 자동 검사 및 통합 검증으로 확인할 수 있는가?
- 탐색·추론·조정·재작업 비용의 감소가 추가된 구조와 검사 유지비를 정당화하는가?

구조의 효과는 directory 수, agent 수, 개별 작업 성공률보다 통합 후 정확성, 실제 변경 범위, context·조정·재작업 비용, 하네스의 적용 정확성과 운영·유지 비용을 함께 기준으로 판단합니다.

## Boundary

이 패턴은 software와 repository의 구조적 품질을 다룹니다. 특정 architecture style, dependency direction, layout, tool 또는 agent 운영 방식을 정하지 않습니다. 구체적인 계약, context loading, task orchestration, 실행 환경 격리와 CI gate는 각 project와 harness가 소유합니다.

## Related Patterns

- [Multi-Agent Development Architecture](multi-agent-development-architecture.md) — 독립 변경, 공유 계약·불변식과 통합 경계의 세부 설계.
- [Filesystem-Legible Structure](filesystem-legible-structure.md) — filesystem의 탐색성과 구조·convention 사이의 trade-off.
- [Source-Mirrored Test Structure](source-mirrored-test-structure.md) — source와 test 사이의 예측 가능한 대응 관계.
- [Directory Context Capsule](../context-engineering/directory-context-capsule.md) — scope-local context의 구성과 discovery.
- [Executable Output Checks](executable-output-checks.md) — 기계적으로 관찰 가능한 성질과 executable feedback의 설계.
