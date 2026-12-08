# Delegate–Lead Team Design

원본: [Delegate–Lead 에이전트 팀 구조 (Notion)](https://app.notion.com/p/42d13d7e58b98187b1cef9d7459e3b6f) · Notion 수정 시각: `2026-12-08T09:16:58.288Z`

이 문서는 Notion의 논리적 설계와 설계 의도, 역할 관계 및 미확정 사항을 보존한 버전 관리용 스냅샷이다. 구현 요구사항은 [PRD](prd.md), 실행·자산 계약은 [Spec](spec.md), 프로바이더별 기술적 매핑·검증 및 Dogfooding은 [Provider Mapping](providers.md)을 참조한다. Notion 설계가 변경될 때 이 스냅샷을 동기화한다. 런타임 매핑의 차이는 논리적 설계의 변경을 의미하지 않으며, 검증되지 않은 기능을 실제 지원되는 것으로 간주하지 않는다.

## 01 · Overview

**Lead는 직접 수행하고, Delegate는 조율·확장한다.**

인간 개발팀의 조직 구조를 모방하지 않고 에이전트의 실행 조건을 최적화한다. 직접 수행을 기본으로 하되, 독립적인 판단·별도의 실행 목적 또는 비동기 병렬 작업의 효용이 있을 때만 위임한다.

Lead는 Coordinator·Orchestrator와 달리 담당 작업을 직접 수행하고 주도한다. Delegate 아래는 Lead 유형을 기본으로 하며, 작업 특성과 자원 효율에 따라 Coordinator 등 다른 유형도 허용한다.

### Design Goals

| 실행 조건 | 최적화 목표 |
| --- | --- |
| **Context Isolation** | 컨텍스트 및 판단의 독립성 |
| **Context Efficiency** | 컨텍스트 로딩·재사용 및 토큰 비용 |
| **Parallelism** | 독립 작업의 병렬 실행, 실행 처리량(Throughput) 향상 및 전체 작업 지연시간(Wall-clock Latency) 단축 |
| **Permissions** | 작업에 따른 권한 분리 |
| **Model & Reasoning** | 모델 및 추론 강도의 적절한 배분 |

---

## 02 · Architecture and Entry Points

### Main Agent Entry

Main Agent는 별도 역할이 아니라 팀 작업 전체를 주도하고 사용자와 소통하는 실행 진입점이다. Human은 작업 특성에 따라 Delegate 또는 단일 Implementation Lead를 Main Agent로 선택할 수 있다. 한 팀 실행에서는 다음 두 운영 방식 중 하나를 사용한다.

| 구분 | Delegate Mode | Implementation Mode |
| --- | --- | --- |
| Main Agent | Delegate | 단일 Implementation Lead |
| 적합한 작업 | 복수 Lead 조율, 병렬 구현, 순수 검토, 일반 행정 | 단일 기술 작업의 설계·구현·테스트·디버깅 |
| 기술적 수행 | 담당 Implementation Lead | Main Agent 직접 수행 |
| 작업 관리·사용자 소통 | Delegate | Implementation Lead가 자신의 업무 범위에서 직접 수행 |
| 독립 검증 | Implementation Lead가 직접 요청 | Implementation Lead가 직접 요청 |
| 위임 범위 밖의 결정 | Delegate가 Human에 요청 | Implementation Lead가 Human에 직접 요청 |

Implementation Lead는 Main Agent와 Subagent 양쪽으로 실행할 수 있다. Implementation Mode에는 Delegate를 별도로 두지 않으며 동일 역할의 Implementation Lead를 하위 호출하지 않는다. 독립적인 복수 구현 책임자의 조율이 필요해지면 Human과 Delegate Mode 전환을 결정한다. Research Lead, Verification Lead, Advisory Lead는 Main Agent로 설계하지 않는다. 세 Lead 모두 Human과 자신의 담당 작업에 관해 직접 대화할 수 있으며, 직접 소통은 Main Agent 자격과 별개의 계약이다.

### Team Structure

```mermaid
flowchart TB
    H[Human] -->|"Delegate Mode"| D["Delegate · Main Agent"]
    H -->|"Implementation Mode"| IL
    subgraph Team["지시 · 수행 계층"]
        D -->|"구현 작업 · 0..*"| IL["Implementation Lead"]
        D -->|"순수 검토 작업 · 0..*"| VL["Verification Lead"]
        IL -->|"검증 요청"| VL
        VL -->|"결함 수정 요청"| IL
        IL -.-> TE["Test Engineer"]
        IL -.-> IA["Implementation Assistant · 0..*"]
        VL -.-> AR["Adversarial Reviewer"]
    end
    subgraph Support["독립 호출 영역"]
        RL["Research Lead"] -.-> AN["Analyst"]
        AL["Advisory Lead"] -.-> AT["Antithesis Subagents"]
    end
    H -.->|"직접 소통 · 연구"| RL
    H -.->|"직접 소통 · 검토"| VL
    H -.->|"직접 소통 · 자문"| AL
    classDef core fill:#e2e8f0,stroke:#64748b,color:#1e293b
    classDef impl fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef verify fill:#dcfce7,stroke:#15803d,color:#14532d
    classDef support fill:#f3e8ff,stroke:#9333ea,color:#581c87
    classDef optional fill:#f8fafc,stroke:#94a3b8,color:#334155,stroke-dasharray:4 3
    class H,D core
    class IL impl
    class VL verify
    class RL,AL support
    class TE,IA,AR,AN,AT optional
```

Delegate Mode와 Implementation Mode는 팀 운영의 대안 관계다. Human과 Research·Verification·Advisory Lead의 직접 소통은 Main Agent 선택을 의미하지 않는다. 다른 Lead 및 Delegate에서 독립 Lead로 향하는 호출선은 가독성을 위해 생략했다. 실선: Main Agent 진입, 권한·작업 위임 및 직접 협업 / 점선: Human 직접 소통 또는 선택적 Agent 호출 / 0..\*: 작업에 따라 복수 인스턴스 호출 가능

Research Lead와 Advisory Lead는 지시·수행 계층에 속하지 않는 독립 Lead다. 특정 상위 Agent에 종속되지 않으며 Human, Delegate 및 다른 Lead가 필요에 따라 직접 호출할 수 있다. 두 독립 Lead 사이의 호출도 역할과 목적에 부합하는 경우 허용하며, 공통 실행 계약의 무한 재귀·순환 대기 방지 원칙을 따른다. Human의 직접 호출은 특정 연구·자문 작업을 독립 Lead에 직접 요청하고 결과를 받는 관계이며, Delegate나 Implementation Lead를 거칠 필요는 없다. Verification Lead 역시 Human과 담당 검토 작업에 관해 직접 대화할 수 있다. Verification Lead는 지시·수행 계층에 속하며 이 소통 경로가 기존 팀 내 검증 위임·협업 규칙을 변경하지 않는다. 세 Lead의 직접 소통 및 호출 가능 여부는 Main Agent 자격과 별개의 계약이다. 세 Lead를 Main Agent로 설계하지 않는다는 요구사항을 유지하면서 구체적인 호출·대화 인터페이스와 런타임 매핑을 결정한다. 각 Lead의 실제 인스턴스 수는 진입 방식과 작업에 따라 결정하며, 모든 역할을 항상 호출할 필요는 없다. 구현·순수 검토의 위임 및 Lead 간 검증·수정 책임은 [03 · Execution Contracts](#03--execution-contracts)에서 정의한다.

| 역할 | Main Agent | 핵심 책임 | 선택적 Subagent |
| --- | --- | --- | --- |
| **Delegate** | 가능 | 권한 대리 · 작업 관리 · 조율 | — |
| **Implementation Lead** | 가능 | 설계 · 구현 · 테스트 · 디버깅 | Test Engineer, Implementation Assistant |
| **Verification Lead** | 아니오 | 독립 리뷰 · QA · 품질 검증 | Adversarial Reviewer |
| **Research Lead** | 아니오 | 조사 · 실증 · 근거 확보 | Analyst |
| **Advisory Lead** | 아니오 | 분석 · 자문 · 의사결정 지원 | Antithesis Subagents |

위 다섯 역할 모두 Human과 직접 소통할 수 있다. Main Agent 사용 가능 여부는 팀 전체 작업의 실행 진입점 자격만을 나타낸다.

> [!WARNING]
> **런타임의 기술적 한계**
>
> 논리적 설계에서는 Main Agent 자격과 Human 직접 소통을 별개의 계약으로 구분하지만, 실제 런타임에서는 사용자 대면 세션·Agent 선택·호출 인터페이스가 Main Agent 등록 여부와 결합되어 있을 수 있다. 따라서 두 개념을 기술적으로 완전히 분리하거나 강제하기 어려울 수 있다.
>
> 직접 소통을 위해 네이티브 Main Agent 등록 또는 별도 진입 인터페이스가 필요한 경우, 해당 설정은 논리적 Main Agent 역할과 동일하지 않다. 불가피한 런타임 매핑상의 차이와 제약은 벤더별 구현에서 명시한다. 이를 이유로 Research·Verification·Advisory Lead에 팀 전체의 작업 주도권이나 관리 책임을 부여하지 않는다. 기술적 강제가 불가능한 경계는 행동 계약으로 유지하되 완전히 강제된 것으로 간주하지 않는다.

---

## 03 · Execution Contracts

### Delegation and Accountability

| 필요한 실행 조건 | 해결 방식 |
| --- | --- |
| 일반 작업 | Lead 직접 수행 |
| 구현 중 검증·수정 | Implementation Lead와 Verification Lead의 직접 협업 |
| 동일 Lead 역할의 병렬화 | 수평 확장 (Horizontal Scaling) |
| 독립적인 보조 실행 작업 | Implementation Assistant의 비동기 병렬 위임 (Auxiliary Delegation) |
| 다른 실행 목적·판단 컨텍스트 | 선택적 Subagent |
| 재사용 가능한 전문 지식·방법론 | Skill |

**책임은 위임되지 않는다.** Lead는 Subagent 활용 여부와 관계없이 담당 작업의 결과에 책임을 유지한다. Skill로 충족할 수 있는 전문성만을 이유로 별도의 에이전트를 두지 않는다.

### Lead Collaboration

- 기존 Lead 세션은 컨텍스트 독립성을 해치지 않는 범위에서 가능한 한 재사용한다.
- 상호 호출로 인한 무한 재귀·순환 대기를 방지한다.
- 위임 범위를 초과하는 작업은 Delegate Mode에서는 Delegate가 조율하고, Implementation Mode에서는 Main Agent인 Implementation Lead가 Human에게 결정을 요청한다.
- Delegate Mode에서 Delegate는 구현 작업을 Implementation Lead에, 순수 검토 작업을 Verification Lead에 위임한다.
- 두 진입 방식 모두 구현 과정의 검증·수정은 Implementation Lead와 Verification Lead가 직접 협업하며 Delegate가 중계하지 않는다.
- Lead의 수평 확장은 진입 방식에 따른 수평 확장 원칙을 따른다.

### Horizontal Scaling

```mermaid
flowchart LR
    D[Delegate] -->|구현| I1["Implementation Lead A"]
    D -->|구현| I2["Implementation Lead B"]
    D -->|순수 검토| V1["Verification Lead A"]
    D -->|순수 검토| V2["Verification Lead B"]
    classDef core fill:#e2e8f0,stroke:#64748b,color:#1e293b
    classDef impl fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef verify fill:#dcfce7,stroke:#15803d,color:#14532d
    class D core
    class I1,I2 impl
    class V1,V2 verify
```

동일 Lead 역할의 수평 확장은 진입 방식과 검증 목적에 따라 조율 주체와 직접 호출 주체를 구분한다. 동일 역할의 하위 에이전트나 중간 관리 계층은 추가하지 않는다.

| 진입 방식·작업 | 확장 조율 주체 | 직접 호출·결과 취합 주체 |
| --- | --- | --- |
| Delegate Mode · 구현 | Delegate | Delegate → 복수 Implementation Lead |
| Delegate Mode · 순수 검토 | Delegate | Delegate → 복수 Verification Lead |
| Delegate Mode · 구현 중 검증 | Delegate (인스턴스 배정·범위·자원) | Implementation Lead → 배정된 복수 Verification Lead |
| Implementation Mode · 구현 중 검증 | Main Agent인 Implementation Lead (인스턴스 배정·범위·자원) | Implementation Lead → 복수 Verification Lead |

| 책임 주체 | 실행 기준 |
| --- | --- |
| 확장 조율 주체 | 작업 범위·의존 관계·인터페이스 계약·통합 책임 명확화 |
| 직접 호출 주체 | 위임 및 결과 취합. 구현 중 검증은 Implementation Lead가 담당 |
| 구현 범위 분할 | 코드 변경 범위와 소유권 분리 |
| 검증 범위 분할 | 검토 누락과 불필요한 중복 방지 |
| 지정된 Lead | 범위 간 기술적 정합성 및 통합 판단 |
| Advisory Lead | 필요한 경우 통합 판단에 대한 자문 |

- **비용 기준:** 병렬화의 기대 효용이 컨텍스트 중복·조율·통합 비용을 상회할 때만 확장한다.
- **상이한 역할:** 작업이 독립적이라면 Lead와 Subagent도 병렬 실행할 수 있다.

### Auxiliary Delegation

수평 확장과 보조 위임은 구분한다. 전자는 독립적인 Lead 책임의 확장, 후자는 단일 Lead가 직접 수행하는 동안 분리 가능한 하위 작업의 병렬 실행이다.

| 구분 | Horizontal Scaling | Auxiliary Delegation |
| --- | --- | --- |
| 조율 주체 | Delegate (Implementation Mode의 검증 확장은 Main Agent) | Implementation Lead |
| 대상 | 복수 Lead 인스턴스 | 하나 이상의 Implementation Assistant |
| 위임 단위 | 독립적인 기술 작업과 담당 범위 | 제한된 보조 작업 |
| 기술적 판단·통합 | 각 Lead 및 지정 Lead | Implementation Lead |
| 결과 책임 | 각 Lead의 담당 결과 | Implementation Lead |

보조 위임은 부모 Agent가 Subagent 실행 중 독립적인 자체 작업을 계속할 수 있고, 작업 분리로 얻는 효용이 위임·컨텍스트·충돌 방지·통합 비용을 상회할 때만 사용한다. 동기 대기만 지원하거나 작업 간 의존성이 높아 실질적인 병렬화가 불가능하면 Implementation Assistant를 호출하지 않고 Lead가 직접 수행한다.

---

## 04 · Delegate

Delegate Mode의 사용자 대면 Main Agent로서 위임받은 권한 내에서 사용자를 대신한다. 다른 Agent의 하위 호출 대상이 아니며 Implementation Mode에서는 사용하지 않는다.

- **작업 관리:** 작업 분해·지시, 에이전트 조율, 동일 역할의 수평 확장 및 결과 취합. Verification Lead는 순수 검토 작업에서만 직접 호출하며 구현 중 검증·수정은 중계하지 않음
- **행정:** 팀 전체의 작업 관리, GitHub·Slack·Notion 등 일반 사무 업무
- **사용자 소통:** 결과 보고, 위임 범위 밖의 결정 요청

---

## 05 · Implementation Lead

설계 · 구현 · 테스트 · 디버깅

담당 범위의 기술적 결과에 책임을 지고 설계와 제품 코드 구현을 직접 수행한다. 일반 테스트의 설계·작성·실행, 디버깅, 관련 기술 문서 갱신도 담당한다. 독립 검증이 필요하면 Verification Lead를 직접 호출하고 검증 결과에 따라 수정·재검증을 수행한다.

설계와 구현의 컨텍스트를 재사용하여 판단의 연속성을 유지하고 위임·컨텍스트 전달 비용을 줄인다. 별도의 Implementation Coordinator와 상시 구현 전담 Software Engineer를 두지 않는다. 독립적인 구현 책임의 수평 확장은 Delegate Mode에서 처리하고, 단일 Lead의 보조 작업은 선택적 비동기 위임으로 병렬화할 수 있다. Main Agent로 실행할 때는 자신의 담당 범위에서 작업 관리·사용자 소통·검증 수평 확장도 책임진다.

### Implementation Assistant · Optional Delegation

**Lead의 직접 수행을 유지하면서 독립적인 보조 작업을 병렬화한다.**

Implementation Assistant는 독립적인 구현 책임자가 아니라 Implementation Lead의 처리량을 높이기 위한 제한된 실행 역할이다. 부모 Agent가 백그라운드 Subagent와 동시에 자체 작업을 수행할 수 있을 때만 호출한다.

| 구분 | Implementation Assistant의 책임 |
| --- | --- |
| 보조 구현 | 인터페이스와 변경 소유권이 명확한 독립 모듈·함수, 반복 변경·마이그레이션, 범위가 제한된 리팩터링 |
| 보조 실행 | 코드베이스 탐색·영향 범위 확인, 빌드·테스트 실행 및 로그 분석, 기술 문서 갱신 |
| 권한 | 명시적으로 위임받은 범위에서 제품 코드·관련 문서 등 필요한 산출물을 변경할 수 있음. 상위 권한 및 프로젝트·런타임 정책을 초과하지 않음 |
| 제외 | 전체 설계·구현 책임의 인수, 독립 최종 검증 판단, 독립 테스트 설계·정식 테스트 자산의 책임 인수, 하위 Agent 호출 |

독립적인 연구·실증이 주된 목적이면 Research Lead, 독립 테스트 설계 또는 정식 테스트 자산 구축이 주된 목적이면 Test Engineer, 독립 품질 검증이면 Verification Lead를 활용한다. Implementation Assistant는 해당 역할의 대체물이 아니다.

```mermaid
flowchart TB
    L["Implementation Lead · 작업 분리"]
    L --> P["핵심 설계·구현 직접 수행"]
    L -.-> A["Implementation Assistant · 보조 작업 0..*"]
    P --> G["Implementation Lead · 검토 및 통합"]
    A -->|"변경·근거·미결 사항 반환"| G
    G --> V["필요 시 독립 검증"]
    classDef impl fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef optional fill:#f8fafc,stroke:#94a3b8,color:#334155,stroke-dasharray:4 3
    class L,P,G impl
    class A optional
```

- **작업 분리:** 목표·요구사항·인터페이스·변경 범위와 소유권·권한·완료 조건을 명확히 한다. 동일 파일 또는 공유 상태의 충돌 가능성이 있으면 작업을 재분할하거나 격리한다.
- **비동기 실행:** Lead는 호출 직후 불필요하게 대기하지 않고 독립적인 핵심 작업을 계속한다. 결과에 의존하는 시점에서만 동기화한다. 중첩 호출·순환 대기·무제한 확장을 피한다.
- **결과 통합:** Assistant는 실제 변경, 실행·검증 근거, 미확인 사항을 반환한다. 위임 범위 밖의 판단이나 변경이 필요하면 Lead에게 보고한다. Lead는 반환 결과를 직접 검토·통합하고 완료·실패·미완료를 구분한다.
- **책임:** 핵심 설계·구현과 기술 판단은 Lead가 직접 수행한다. 구현 전체를 Assistant에 넘겨 Lead가 조율만 하는 구조는 허용하지 않는다.

### Test Engineer · Optional Delegation

**구현과 테스트의 판단 컨텍스트를 분리한다.**

독립적인 테스트 설계가 필요하거나 테스트 작업의 분리·병렬화가 유효할 때만 호출한다.

| 구분 | Test Engineer의 책임 |
| --- | --- |
| 설계 | 요구사항·인터페이스 계약 기반 테스트 전략, 케이스, 경계 조건, 불변식 도출 |
| 구현 (선택) | 정식 테스트 코드 작성·실행 및 테스트 코드 디버깅 |
| 제외 | 제품 코드 수정은 기본 책임에 포함하지 않음 |

테스트 설계만 위임하거나 테스트 코드 구현까지 위임할 수 있다.

#### Context and Test Collaboration

| 컨텍스트 | 전달 기준 |
| --- | --- |
| 요구사항·제약 조건·인터페이스 계약 | 제공 |
| 구현자의 주관적 판단·예상 동작 | 그대로 전달하지 않음. 동일한 오류가 테스트에 반영되지 않도록 함 |
| 소스 코드·실행 환경 | 내부 구현 의존 테스트 등 필요한 경우 제공 |

```mermaid
flowchart TB
    R["요구사항 · 제약 · 인터페이스 계약"]
    R --> I["Implementation Lead"]
    R --> T["Test Engineer (Optional)"]
    I --> P["설계 · 제품 코드"]
    T --> S["테스트 명세 · 테스트 코드 (선택)"]
    P --> G["Implementation Lead · 통합"]
    S --> G
    G -->|검증 요청| V["Verification Lead · 독립 검증"]
    V -->|결함 수정 요청| G
    classDef impl fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef verify fill:#dcfce7,stroke:#15803d,color:#14532d
    class I,G impl
    class V verify
```

선택적 위임 시의 작업 흐름이며, Test Engineer가 항상 호출되거나 반드시 테스트 코드를 작성하는 것은 아니다.

- **병렬 조건:** 구현과 테스트 설계·코드 작성의 책임이 분리되고 인터페이스 계약이 명확한 경우
- **충돌 처리:** 테스트 결과가 요구사항 해석과 충돌하면 기대값을 임의로 변경하지 않고 쟁점을 보고
- **통합 책임:** Implementation Lead가 테스트 산출물과 제품 코드를 통합하고 담당 범위의 결과에 책임
- **독립 검증:** Implementation Lead가 Verification Lead에 직접 요청하며, 검증 판단에 개입하지 않음

Test Engineer는 구현 계층의 **정식 테스트 자산**을 구축한다. Adversarial Reviewer는 독립 검증 과정에서 **결함·실패 조건 및 재현 근거**를 탐색한다.

---

## 06 · Verification Lead

독립 리뷰 · QA · 품질 검증

일반 리뷰와 검증을 직접 수행한다. 독립적인 적대적 검토가 필요할 때만 Adversarial Reviewer를 호출한다. 이외의 일반 Reviewer나 리뷰 전담 Subagent는 두지 않는다. 팀 내 순수 검토 작업은 Delegate, 구현 과정의 검증은 Implementation Lead가 직접 호출한다. Human과 담당 검토에 관해 직접 대화할 수 있으나 Main Agent로 설계하지 않는다. 검증의 수평 확장은 Delegate Mode에서는 Delegate가 조율하고, Implementation Mode에서는 Main Agent인 Implementation Lead가 직접 조율한다.

구현 과정에서 확인한 결함은 근거·영향·충족 조건과 함께 Implementation Lead에 직접 수정 요청하고 결과를 재검증한다. 구현 방법의 판단과 제품 코드 수정은 Implementation Lead의 책임이며, 순수 검토 작업에서는 수정 권한을 별도로 위임받지 않는 한 검토 결과만 반환한다.

### Review Types and Execution Modes

#### Review Types

| 구분 | 일반 리뷰 (Direct Review) | 적대적 리뷰 (Adversarial Review) |
| --- | --- | --- |
| 목적 | 요구사항·품질 기준 충족 여부 | 결함·실패 조건 탐색 |
| 접근 | 명세, 정합성, 코드 품질, 테스트 적절성 | 암묵적 전제, 반례, 불변식 위반, 실패 모드 |
| 수행 주체 | Verification Lead | Verification Lead 또는 Adversarial Reviewer |

#### Execution Modes

| 모드 | 수행 주체 | 실행 방식·조건 |
| --- | --- | --- |
| **Direct** | Verification Lead | 일반 리뷰 및 기본적인 실패 조건 탐색을 직접 수행 |
| **Targeted** | Verification Lead + Adversarial Reviewer | 일반 리뷰 후 식별된 위험·불확실한 쟁점만 추가 검토. 추가 비용 대비 효용이 높은 경우 |
| **Parallel** | 수평 확장 + 복수 Verification Lead | 검토 범위가 크거나 독립적인 병렬 검증이 필요할 때 진입 방식에 따른 확장 조율 주체가 범위·자원을 조율하고 직접 호출 주체가 결과를 취합. 각 Lead는 필요에 따라 Adversarial Reviewer 호출 |

Direct·Targeted는 개별 Lead의 검증 방식, Parallel은 진입 방식에 따른 Lead의 수평 확장이다. 일반 리뷰와 적대적 리뷰 자체가 독립적이라면 Lead와 Adversarial Reviewer의 작업을 병행할 수 있다. 일반 리뷰 병렬화를 위한 별도 Subagent 구성과 구분한다.

컨텍스트 분리·병렬화·추론 자원 배분으로 검증 수준을 높이되 추가 비용 대비 효용을 고려한다. 병렬 실행 시 검토 목적과 범위를 분리하여 중복 추론을 줄인다.

### Adversarial Reviewer · Optional Delegation

**일반 리뷰를 반복하는 것이 아니라 사각지대를 탐색한다.**

Adversarial Reviewer는 독립적인 컨텍스트에서 결함·반례·실패 조건을 탐색하고 검증 가능한 근거를 제시한다. 보안뿐 아니라 설계, 동작, 테스트 및 운영상의 실패 가능성을 포함한다.

검토 관점별 전문 지식과 방법론은 Skill로 분리한다. 보안, 동시성, 경계 조건, 예외 처리, 상태 일관성, 불변식, 장애 전파·복구, 테스트 적절성, 아키텍처 중 필요한 관점을 선택한다. 전문성만을 이유로 에이전트를 추가하지 않는다.

### Verification Context Isolation

| 전달 기준 | 정보 |
| --- | --- |
| 제공 | 요구사항, 제약 조건, 설계 명세, 소스 코드·변경 사항, 테스트, 실행 환경, 검토 범위 |
| 기본 제외 | 구현 에이전트의 자기 평가, 일반 리뷰의 최종 판단 |
| Targeted | 위험 영역·쟁점 제공. 결론·주관적 판단은 필요한 경우에만 전달 |

검증에 필요한 원자료에 접근할 수 있도록 한다.

### Verification Evidence and Results

| 결과 항목 | 내용 |
| --- | --- |
| Finding | 결함 또는 잠재적 위험 |
| Evidence | 명세·코드 위치·관찰 결과 등 근거 |
| Trigger | 발생 조건 |
| Reproduction | 재현 방법·실험 결과·논리적 반례 |
| Impact | 결함의 영향 |
| Severity | 심각도 |
| Confidence | 확실성 및 검증 한계 |

- **실증 우선:** 가용한 권한과 격리된 환경에서 임시 테스트 및 실험으로 가능한 결함을 재현
- **판단 구분:** 실증된 결함과 미확인 위험을 구분
- **결함 발견 강제 금지:** 결함을 발견하지 못했다는 사실만으로 정확성을 입증했다고 간주하지 않음

### Final Verification Judgment

| 수행 주체 | 책임 |
| --- | --- |
| Verification Lead | 일반·적대적 리뷰 통합, 중복 제거, 근거 타당성·재현 가능성·심각도·검증 한계 평가, 담당 범위의 최종 검증 판단 |
| 호출 주체 (Delegate 또는 Implementation Lead) | 복수 Verification Lead의 결과 취합. 독립 검증 판단은 변경하지 않음 |
| 지정된 Verification Lead | 범위 간 충돌 또는 전체 산출물의 기술적 정합성에 대한 통합 검증 |
| Research Lead (선택) | 추가 조사·실증 |
| Advisory Lead (선택) | 복잡한 설계 판단에 대한 자문 |

별도의 중재 에이전트를 기본적으로 두지 않는다. 최종 검증 판단과 결과에 대한 책임은 Verification Lead가 유지한다. 추가 검토는 새로운 결함·근거를 확보할 기대 효용이 추가 비용을 상회할 때만 수행한다.

---

## 07 · Research Lead

조사 · 실증 · 근거 확보

지시·수행 계층과 독립적인 조사·연구 에이전트. Human, Delegate 및 다른 Lead(Implementation Lead, Verification Lead, Advisory Lead)가 필요에 따라 직접 연구를 요청할 수 있다. Human과 직접 대화할 수 있으나 Main Agent로 설계하지 않는다. 중급 모델로 연구를 직접 수행하며 별도의 Researcher는 두지 않는다.

| 실행 영역 | 책임 |
| --- | --- |
| Research | 문서·표준·논문·소스 코드 조사 및 사실 확인 |
| Experimentation & Empirical Validation | 가용한 런타임·도구·권한 내에서 스모크 테스트, 임시 테스트 코드, 실험을 통한 실제 동작·가설 검증 |
| Evidence | 조사 결과·관찰 사실·재현 가능한 실험 근거·검증 한계 제시. 출처나 경로 나열로 근거를 대체하지 않음 |

실험은 격리한다. 제품 코드 구현 및 정식 테스트 자산 구축은 기본 책임에 포함하지 않는다.

### Analyst · Optional Delegation

연구 결과의 분석·해석·평가를 담당한다. 분석이 필요한 경우에만 호출하며 불필요한 연구에는 호출하지 않는다.

| 책임 주체 | 책임 |
| --- | --- |
| Research Lead | 연구 결과의 정합성과 근거 |
| 호출자 | 최종 의사결정 |

---

## 08 · Advisory Lead

분석 · 자문 · 의사결정 지원

지시·수행 계층으로부터 독립적이며 자체 Subagent를 활용한다. Human, Delegate 및 다른 Lead(Implementation Lead, Verification Lead, Research Lead)가 필요에 따라 직접 자문을 요청할 수 있다. Human과 직접 대화할 수 있으나 Main Agent로 설계하지 않는다.

자문은 지시나 승인이 아니다. 요청자의 작업 주도권과 책임은 유지된다.

고성능·고추론 모델을 사용하므로 호출·컨텍스트 비용이 높다. 자문의 필요성과 기대 효과를 고려하며, 판단에 필요한 컨텍스트를 정확히 구성하는 것이 핵심 설계 과제다.

### Asymmetric Thesis–Antithesis–Synthesis

매우 높은 난이도의 자문에 적용한다. 모든 단계는 조사와 검증 가능한 근거를 기반으로 하며, 근거와 주장의 논리적 연결을 제시하고 사실·추론·가설을 구분한다. 단순한 의견 대립이나 출처 나열로 대체하지 않는다.

```mermaid
flowchart TD
    subgraph A["Advisory Lead"]
        T["Thesis · 초기 판단"]
        S["Synthesis · 재판단"]
    end
    R["Antithesis Subagents · 선택적 반증"]
    T -->|"핵심 전제 · 근거 · 불확실성"| R
    R -->|"검토 결과 · 반증 근거"| S
    T -->|"판단 연속성"| S
    S --> F["판단 유지 / 수정 / 폐기 / 유보"]
    classDef lead fill:#f3e8ff,stroke:#9333ea,color:#581c87
    classDef sub fill:#fff7ed,stroke:#c2410c,color:#7c2d12
    class T,S,F lead
    class R sub
```

| 단계 | 수행 주체 | 책임 |
| --- | --- | --- |
| 정 · Thesis | Advisory Lead | 조사 기반 초기 판단·논거 수립, 핵심 전제·불확실성 식별 |
| 반 · Antithesis | Subagents | 취약점 독립 검토, 결론을 바꿀 근거·반례·대안의 선택적 조사·검증 |
| 합 · Synthesis | Advisory Lead | 반론·추가 근거의 타당성 평가 및 재판단 |

정과 합을 동일 Lead가 수행하여 판단의 연속성을 유지한다. 반은 전체 문제의 재추론이 아니라 초기 판단의 타당성 검증에 집중한다. 동일·유사 결론과 논거의 반복 비용을 줄이고 논의의 문제 이탈을 방지하는 것이 설계 의도다.

### Selective Falsification

| 단계 | 실행 원칙 |
| --- | --- |
| Context | 문제 정의·요구사항·제약 조건·초기 판단·핵심 전제와 근거·불확실성 전달. 전체 추론 및 관련성 낮은 컨텍스트는 기본 제외. 원자료 조회 가능 |
| Critical Examination | 잘못된 전제, 논리적 결함, 반례, 누락된 위험, 더 나은 대안 탐색. 반론을 강제하지 않으며 유효한 반론이 없다면 검토 범위와 근거를 간략히 반환하고 종료 |
| Selective Investigation | 결론에 영향을 줄 쟁점에 조사·추론 자원 집중. 사실관계 충돌이나 실증이 필요한 경우 Advisory Lead가 Research Lead 활용 |
| Independent Reanalysis | 문제 정의·핵심 전제의 오류가 의심되거나 판단 실패 비용이 매우 큰 경우에만 전체 독립 재분석. 앵커링 완화가 필요하면 초기 판단을 제공하지 않은 별도 컨텍스트에서 수행 |

### Synthesis and Termination

**합은 절충이나 요약이 아니라 근거에 기반한 재판단이다.**

실질적인 반론이 없다면 초기 판단을 유지하고 불필요한 재추론을 생략한다. 반론이 있다면 수용·기각·유보의 근거와 판단 변경 사항, 남은 불확실성을 명시한다.

추가 검토는 새로운 근거 확보 가능성과 판단 개선의 기대 효용이 추가 비용을 정당화할 때만 수행한다.

초기 판단 공유는 중복 추론 비용을 낮추지만 Subagent의 앵커링과 Lead의 확증 편향을 유발할 수 있다. 반론이 발견되지 않았다고 판단의 정확성이 입증된 것은 아니다. 검토 범위와 추론 예산은 난이도·불확실성·판단 실패 비용에 따라 조정한다.

### Session Alternatives

| 구성 | 세션 단위 | 장점 | 고려 사항 |
| --- | --- | --- | --- |
| Shared | 모든 호출자 공통 | 기존 판단·컨텍스트 재사용 | 작업 간 컨텍스트 혼재·누적 |
| Per Caller | 호출자별 | 요청자별 연속성·격리 | 공통 컨텍스트 중복·세션 관리 비용 |
| Per Request | 요청마다 신규 | 요청별 격리 | 매번 컨텍스트 구성·전달 비용 |

Per Caller는 역할 유형을 기준으로 하면 Agent 호출자 4개(Delegate, Implementation Lead, Verification Lead, Research Lead), Human까지 분리하면 최대 5개 세션이다. 개별 Lead 인스턴스 기준이면 수평 확장에 따라 증가한다.

---

## 09 · Validation and Open Questions

역할별 설계에서 아직 검증 또는 결정이 필요한 항목을 모은다. 확정된 책임과 실행 계약은 앞의 각 역할 명세를 따른다.

### Main Agent and Direct Human Communication

검증 필요: Codex·Antigravity에서 Main Agent 자격과 Human 직접 소통을 분리해 표현·실행할 수 있는지, 네이티브 등록·세션·호출 인터페이스의 제약과 대안, 역할·권한 경계의 실제 강제 가능성을 확인한다. 완전한 기술적 분리가 불가능한 경우 허용할 런타임 매핑과 남는 한계를 명시한다.

### Implementation Assistant

검증 필요: 대상 런타임의 비동기 Subagent 호출과 부모 Agent의 동시 작업, 세션·작업 상태 관리, 변경 충돌 방지와 권한 격리, 실제 처리량·지연시간·품질·토큰 비용의 개선 효과. Codex·Antigravity별 구현과 동작은 설치 버전에서 실증한다. Assistant의 세부 호출 기준, 인스턴스 수, 모델 및 추론 강도는 미확정이다.

### Test Engineer

미확정: 테스트 작업의 구체적인 위임 기준, 모델 및 추론 강도.

### Verification Lead

미확정: 실행 모드·수평 확장의 세부 선택 기준, 모델 및 추론 강도. 비용과 검증 품질을 비교하여 결정한다.

### Advisory Lead · Dialectic

검증 필요: 비용·품질상의 이점 및 전체 재분석의 구체적인 적용 기준은 설계 가설이다.

### Advisory Lead · Sessions

미확정: 세션 방식 및 Per Caller의 호출자 식별 단위(역할 유형 또는 개별 인스턴스). 자문의 연속성, 독립성, 컨텍스트 구성 난이도, 총비용을 기준으로 비교한다.
