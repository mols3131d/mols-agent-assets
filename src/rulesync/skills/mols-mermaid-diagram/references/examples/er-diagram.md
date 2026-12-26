# ER Diagram

> `erDiagram` 현재 syntax와 renderer behavior는 target renderer와 Mermaid 공식 문서에서 확인한다.

**entity grain, cardinality, 식별·비식별 관계**가 핵심이면 `erDiagram`을 쓴다. 테이블 목록·runtime 객체 관계를 스키마로 단정하지 않는다.

```mermaid
erDiagram
    CUSTOMER ||..o{ APPLICATION : submits
    APPLICATION ||--|{ LOAN : contains
    LOAN }o..|| PRODUCT : uses

    CUSTOMER {
        string customer_id PK
    }
    APPLICATION {
        string application_id PK
        string customer_id FK
    }
    LOAN {
        string loan_id PK
        string application_id FK
    }
```

예제는 원본에서 `APPLICATION`과 `CUSTOMER`가 비식별 관계이고, `LOAN`이 `APPLICATION` 없이 존재할 수 없는 식별 관계일 때만 맞다. 선 종류를 미관으로 고르지 않는다.

## Entity Grain Comes First

한 행·인스턴스가 나타내는 단위부터 정한다.

- 이름이 비슷해도 현재 객체·이력 이벤트·aggregate·lookup entity를 합치지 않는다.
- 같은 개념의 grain이 다르면 각각의 인스턴스 단위를 밝힌다.
- 일부 엔터티를 전체 스키마 목록으로 제시하지 않는다.
- history table, bridge entity, weak/dependent entity는 원본에 있을 때만 쓴다.

## Cardinality And Identification Are Separate Contracts

관계선 양끝은 cardinality, 중앙은 식별 유형이다.

- `||`, `o|`, `|{`, `o{` 등은 끝점별 최소·최대 cardinality다.
- 실선 `--`는 **식별 관계**, 점선 `..`는 **비식별 관계**다.
- cardinality가 같아도 식별 여부는 다를 수 있다. 한쪽으로 다른 쪽을 추론하지 않는다.
- FK만으로 식별 관계를 단정하지 않는다. 자식의 존재·식별이 부모에 의존하는지 원본에서 확인한다.
- lifecycle이 종속되면 미관을 위해 점선을 쓰지 않는다.
- 미확인 cardinality·식별 여부를 임의로 채우지 않는다.

## Relationship Labels Have A Perspective

관계 레이블은 **첫 엔터티 관점**에서 읽는다.

```mermaid
erDiagram
    ORDER ||--|{ LINE_ITEM : contains
```

`ORDER contains LINE_ITEM`으로 읽는다. 실선은 원본 모델에서 `LINE_ITEM`의 식별이 `ORDER`에 의존한다는 전제다.

- 반대 방향의 동사를 쓰지 않는다.
- 관계선을 절차 화살표로, `LR`/`TB`나 레이블 방향을 runtime 호출·소유권 흐름으로 읽지 않는다.
- Mermaid 레이블 하나에 양쪽 역할명을 따로 담을 수 없다. 중요하면 별도 스키마·표를 검토한다.

## Keys Are Source Annotations, Not Inference

PK, FK, UK는 원본에 근거할 때만 표시한다. 예제는 세 관계 모두 비식별이라는 전제로 점선을 쓴다. 식별 여부가 불명확하면 선은 생략한다. 확인한 키·cardinality와 미확인 항목은 표에 남긴다.

```mermaid
erDiagram
    PIPELINE_RUN ||..|{ RUN_STEP : contains
    PIPELINE_RUN ||..o{ RUN_ARTIFACT : produces
    RUN_STEP ||..o{ STEP_ERROR : records

    PIPELINE_RUN {
        string run_id PK
        string status
        datetime started_at
        datetime finished_at
    }
    RUN_STEP {
        string step_id PK
        string run_id FK
        string step_name
        string status
    }
    RUN_ARTIFACT {
        string artifact_id PK
        string run_id FK
        string artifact_type
    }
    STEP_ERROR {
        string error_id PK
        string step_id FK
        string error_code
    }
```

- `*_id`라는 이름만으로 PK/FK를 추론하지 않는다.
- Mermaid 키 표기는 DB 제약이나 참조 무결성을 검증하지 않는다.
- 복합 PK/FK, alternate key, multi-key attribute가 중요하면 원본대로 표시한다. 읽기 어려우면 스키마 표를 쓴다.
- cardinality와 FK 유무의 모순은 따로 검토한다.

## Attributes May Be An Excerpt

속성 블록은 **필요한 속성만** 담을 수 있다. 생략한 필드도 스키마에는 있을 수 있다.

```mermaid
erDiagram
    INCIDENT ||..o{ INCIDENT_EVENT : records
    INCIDENT ||..o{ REMEDIATION : proposes
    REMEDIATION ||..o{ APPROVAL : requires

    INCIDENT {
        string incident_id PK
        string current_status
        datetime detected_at
    }
    INCIDENT_EVENT {
        string event_id PK
        string incident_id FK
        string event_type
        datetime occurred_at
    }
    REMEDIATION {
        string remediation_id PK
        string incident_id FK
        string action
    }
    APPROVAL {
        string approval_id PK
        string remediation_id FK
        string decision
    }
```

예제는 현재 상태와 이력 이벤트를 나눈 모델로, 식별 종속은 전제하지 않는다. 원본이 식별 관계면 실선으로 바꾼다.

- 무관한 열까지 모두 옮기지 않는다.
- 속성 일부를 전체 DDL·스키마로 보지 않는다.
- 타입 표기는 DB의 type system을 검증하지 않는다. 정확한 SQL type/default/check/index가 핵심이면 스키마·DDL을 쓴다.

## Nullable Is Not Unknown

최근 Mermaid는 속성 타입의 `?`로 optional/nullable을 표시한다.

```mermaid
erDiagram
    p[Person] {
        string first_name
        string? middle_name
        string last_name
    }
    a["Customer Account"] {
        uuid account_id PK
        string email UK
    }
    p ||..o| a : owns
```

- nullable/optional이 스키마 계약일 때만 `?`를 쓴다.
- 원문에 nullability가 없으면(**unknown**) nullable로 표시하지 않는다.
- 앱의 optional과 DB의 `NULL` 허용 여부가 다르면 표기를 구분한다.

## Entity Identity, Alias And Input Safety

내부 entity ID와 표시 별칭을 구분한다.

- 별칭 변경 후에도 끝점의 entity ID를 유지한다.
- 관계문이 만든 엔터티를 포함해 최종 목록을 원본과 대조한다.
- 생성한 ER 코드의 entity·관계 문구는 quoting·escaping을 검증한다. 따옴표 오류로 **여러 phantom entity**가 생겨도 파싱될 수 있어 “parse succeeded”만으로 승인하지 않는다.
- 특수 문자 이름이 중요하면 파싱한 entity 목록과 대상 출력을 함께 확인한다.

## Direction And Grouping Are Presentation

`direction LR/TB/...`와 최신 그룹 기능은 가독성만 조정한다.

- 왼쪽을 parent, 위쪽을 owner로 단정하지 않는다.
- 논리·스키마 도메인 근거 없이 근접성을 경계로 보지 않는다.
- 세로 화면에 맞춰 cardinality 끝점·식별 관계를 바꾸지 않는다.
- 엔터티·관계가 많으면 schema domain별 개요·상세 분리나 표 분할을 검토한다.

## ER Versus Other Models

- **ER Diagram**: entity grain, crow’s-foot cardinality, 식별 관계, 스키마 속성
- **Class Diagram**: 타입·멤버, inheritance/realization/composition 등 정적 객체 모델
- **Architecture/Flowchart**: 서비스·시스템 의존성, runtime 흐름
- **Table/DDL**: 정확한 column type, constraint, default, index, migration 계약

테이블이 있다고 물리 스키마 전체를 ER Diagram에 넣지 않는다.

## Renderer-Sensitive Review

문법과 **원본 모델·스키마 일치 여부**를 따로 검증한다.

1. 엔터티별 grain·ID와 원본 모델의 일치 여부
2. 양끝 cardinality의 근거와 min/max 반전 여부
3. 실선·점선과 식별·비식별 관계의 일치 여부
4. FK만으로 추론한 식별 관계·소유권
5. 첫 엔터티 관점의 자연스러운 동사와 절차 화살표 오인 가능성
6. PK/FK/UK·nullable 표기의 원본 계약 근거
7. 일부 속성을 전체 스키마로 오해할 여지
8. 별칭·quoted name에 따른 끝점·entity ID 변경
9. 파싱 성공 후 원본과 대조해 찾은 phantom·누락 엔터티
10. 정확한 물리 스키마가 필요할 때 ER로 DDL·스키마를 대체한 오류

cardinality나 키를 추론해 채우지 않는다. 원본 grain·제약부터 확인하거나 스키마 표·DDL로 전환한다.

## Portable Fallback

ER 지원이 불안정하면 **entity grain, 속성 발췌 여부, 키, cardinality, 식별·비식별 관계, 레이블 관점**을 스키마·관계 표에 남긴다. 물리 계약이 핵심이면 원본 DDL·스키마를 우선한다.
