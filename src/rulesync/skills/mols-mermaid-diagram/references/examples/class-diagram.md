# Class Diagram

> `classDiagram` 현재 syntax와 renderer behavior는 target renderer와 Mermaid 공식 문서에서 확인한다.

class·interface·member와 **정적 타입 관계**가 핵심이면 `classDiagram`을 쓴다. runtime 메시지 순서·DB cardinality·조직 소유권을 UML 타입 관계로 바꾸지 않는다.

```mermaid
classDiagram
    class Pipeline {
        +run() Result
        +validate() bool
    }

    class SourceReader {
        <<interface>>
        +read() Records
    }

    class CsvReader {
        +read() Records
    }

    class QualityCheck {
        +evaluate(Records) Report
    }

    SourceReader <|.. CsvReader : implements
    Pipeline ..> SourceReader : reads through
    Pipeline --> QualityCheck : collaborates with
```

관계는 원본 모델의 정적 구조를 나타낸다. 호출마다 의존성 간선을 만들지 않는다.

## Stable Class Identity Before Relationships

Mermaid는 관계문만으로 클래스를 만들 수 있다. 끝점 오타가 문법 오류 대신 **phantom class**로 나타날 수 있다.

- 중요 모델은 핵심 class·interface를 명시한다. 끝점이 해당 ID를 참조하는지 확인한다.
- 내부 이름과 표시 레이블을 구분한다. 레이블 변경 후에도 관계는 유지한다.
- 같은 타입을 namespace나 레이블만 바꿔 별개로 선언하지 않는다.
- 원문에 없는 타입으로 관계를 채우지 않는다.
- 이름 오타로 생긴 클래스가 없는지 원본과 최종 개체 목록을 대조한다.

## Relationship Strength Must Be Source-Backed

Mermaid의 UML 관계 유형은 모양이 아닌 모델에 맞춘다.

| Relation | Use when source model says |
| --- | --- |
| inheritance | 하위 타입의 기본 타입 상속 |
| realization | 클래스의 인터페이스·계약 구현 |
| composition | whole-part의 강한 lifecycle·ownership 결합 |
| aggregation | composition보다 약한 whole-part 관계 |
| association | 구조적 또는 논리적 연관 |
| dependency | 사용 또는 의존 관계 |

- association을 persistent field로, dependency를 temporary method call로 단정하지 않는다.
- “owns”만으로는 부족하다. composition은 부분의 lifecycle이 전체에 결합된 근거가 필요하다.
- aggregation은 모델이 구분할 때만 쓴다. 불확실한 composition의 대안으로 쓰지 않는다.
- 레이블로 관계 유형을 대체하지 않는다. 화살표와 의미를 맞춘다.
- 양방향 관계·lollipop interface 등은 질문에 필요하고 대상 렌더러에서 검증할 때만 쓴다.

## Multiplicity Is A Contract, Not Decoration

Multiplicity는 연결 인스턴스 수의 제약이다.

```mermaid
classDiagram
    class IncidentService {
        +open(Evidence evidence) Incident
        +resolve(string incidentId)
    }

    class Repository~T~ {
        <<interface>>
        +save(T item)
        +findById(string id) T
    }

    class IncidentRepository {
        +save(Incident item)
        +findById(string id) Incident
    }

    class Incident

    Repository <|.. IncidentRepository : implements
    IncidentService "1" --> "1" Repository : repository reference
    IncidentService "1" --> "0..*" Incident : manages
```

`repository reference`는 `IncidentService`와 `Repository`의 구조적 association이 원문에 있다는 전제다. 메서드 호출뿐이면 `..>` dependency가 더 정확할 수 있다.

- 따옴표 안의 multiplicity 표시는 cardinality를 검증하지 않는다.
- `1`, `0..*` 등으로 원본보다 강하게 제한하지 않는다.
- multiplicity를 모르면 기본값 없이 생략한다.
- 관계 방향과 multiplicity의 양 끝을 원문과 대조한다.

## Generic Identity Is Not Parameterized Identity

Mermaid의 generic parameter는 정의·표시용이며 **클래스 ID에는 포함되지 않는다.**

- `class Repository~T~`는 관계문에서 `Repository`로 참조한다.
- `Repository~Incident~`와 `Repository~User~`를 별개 concrete class로 만들지 않는다.
- 원문이 specialization을 독립 타입으로 다루면 별도 concrete class 이름이나 원문에 맞는 표기를 쓴다.
- 중첩·최신 generic 문법이 핵심이면 대상 렌더러에서 파싱과 출력을 확인한다.

## Members Show Responsibility, Not Source Listing

소스 전체를 옮기지 않는다.

```mermaid
classDiagram
    class IncidentService {
        +detect(Baseline, Current) Incident
        +propose(Incident) Remediation
    }

    class EvidenceStore {
        +loadBaseline() Baseline
        +saveIncident(Incident)
    }

    class RecoveryPort {
        <<interface>>
        +execute(Remediation) RecoveryResult
    }

    IncidentService --> EvidenceStore : evidence store
    IncidentService ..> RecoveryPort : recovery dependency
```

- 질문에 필요한 속성·연산만 남긴다.
- 완전성을 위해 framework boilerplate·단순 accessor·무관한 멤버를 넣지 않는다.
- 일부 멤버를 전체 API 계약으로 제시하지 않는다.
- visibility·static/abstract classifier·return type은 원본 계약에만 근거한다.

## Namespace Is A Model Boundary Only When Source Says So

Namespace는 클래스를 묶으며 최근 Mermaid는 레이블·중첩도 지원한다.

```mermaid
classDiagram
    namespace Platform["Data Platform"] {
        namespace Quality {
            class ValidationService {
                +validate(DataSet) Report
            }
        }
        namespace Storage {
            class EvidenceRepository {
                +save(Report)
            }
        }
    }

    ValidationService --> EvidenceRepository : stores evidence in
```

- 배치용 namespace로 원문에 없는 package·module 소유권을 암시하지 않는다.
- 표시 레이블과 내부 namespace ID를 구분한다.
- Hierarchical/compact 모드도 원본 package 계층은 유지한다.
- 여러 namespace에 같은 클래스를 넣어 중복 소속을 암시하지 않는다.

## Class Versus Other Models

- **Class Diagram**: 타입·멤버·inheritance/realization/association 등 정적 구조
- **ER Diagram**: entity grain, crow's-foot cardinality, 식별 관계, 스키마 속성
- **Sequence Diagram**: runtime 참여자·메시지 순서
- **Architecture/Flowchart**: 배포 단위·서비스 topology, 일반 의존성

클래스 이름만 보고 runtime 구조를 Class Diagram으로 그리지 않는다.

## Renderer-Sensitive Review

문법과 별도로 **정적 모델과의 일치 여부**를 검증한다.

1. 원본과 class·interface ID 일치 여부, 오타로 생긴 phantom class
2. 끝점이 참조하는 고정 ID의 정확성 및 레이블과의 구분
3. inheritance, realization, composition, aggregation, association, dependency 강도의 원문 근거
4. 관계 레이블과 화살표 유형의 일치 여부
5. multiplicity의 원문 근거와 끝점 반전 여부
6. generic parameter를 별도 클래스 ID로 참조한 오류
7. 멤버 발췌본을 전체 소스·API 계약으로 오해할 여지
8. 원문의 namespace와 배치용 경계의 구분
9. runtime 호출 순서·DB 관계를 정적 관계로 과도하게 단순화한 부분
10. 최신 namespace·generic·표시 기능이 중요할 때 대상 렌더러의 출력 안정성

더 강한 UML 화살표로 문제를 덮지 않는다. 원문의 타입 관계로 좁히거나 Sequence/ER/Architecture로 직접 표현한다.

## Portable Fallback

렌더러 지원이 불안정하면 **타입 ID, stereotype, 선택한 멤버, 관계 유형, 원문 근거가 있는 multiplicity**를 타입·관계 표에 남긴다. runtime interaction이나 schema cardinality가 핵심이면 전용 다이어그램을 쓴다.
