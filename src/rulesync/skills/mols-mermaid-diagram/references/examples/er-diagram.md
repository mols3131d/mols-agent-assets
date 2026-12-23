# ER Diagram

> `erDiagram` 현재 syntax와 renderer behavior는 target renderer와 Mermaid 공식 문서에서 확인한다.

Entity **grain, relationship cardinality와 identifying/non-identifying relation**이 핵심이면 `erDiagram`을 사용한다. 단순 table listing이나 runtime object relation을 schema fact처럼 표현하지 않는다.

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

예제는 `APPLICATION`이 `CUSTOMER`와 non-identifying relation이고, `LOAN`은 해당 model에서 `APPLICATION` 없이 독립 존재할 수 없는 identifying relation이라는 **source-backed 전제**가 있어야 맞다. Solid/dashed line을 단순 styling으로 선택하지 않는다.

## Entity Grain Comes First

Entity 한 row/instance의 grain부터 정한다.

- Entity 이름이 비슷해도 current object, history event, aggregate와 lookup entity를 합치지 않는다.
- 같은 source concept를 다른 grain으로 두 번 모델링하면 각 entity의 instance 단위를 명시한다.
- 일부 entity만 담은 diagram을 전체 schema inventory처럼 표현하지 않는다.
- History table, bridge entity, weak/dependent entity 등은 source schema/model에 해당 구조가 있을 때만 사용한다.

## Cardinality And Identification Are Separate Contracts

Mermaid ER relationship은 양끝 cardinality와 중앙 identification type을 함께 표현한다.

- `||`, `o|`, `|{`, `o{` 등은 endpoint별 min/max cardinality를 나타낸다.
- Solid `--`는 **identifying relationship**, dashed `..`는 **non-identifying relationship**을 나타낸다.
- Cardinality가 같아도 identifying 여부는 다를 수 있다. 하나로 다른 하나를 추론하지 않는다.
- FK만으로 identifying relationship을 단정하지 않는다. Child existence/identity의 parent 의존 여부를 source model에서 확인한다.
- Source에 lifecycle dependence가 있으면 단순 visual preference로 dashed line을 쓰지 않는다.
- Unknown cardinality나 identification을 보기 좋은 default로 채우지 않는다.

## Relationship Labels Have A Perspective

Mermaid relationship label은 **first entity 관점**에서 읽는다.

```mermaid
erDiagram
    ORDER ||--|{ LINE_ITEM : contains
```

`ORDER contains LINE_ITEM`으로 읽는다. Solid line은 source model이 `LINE_ITEM`을 `ORDER`에 identifying-dependent한 entity로 정의한다는 전제다.

- Label에 반대 방향 동사를 쓰지 않는다.
- Relationship line은 process-flow arrow가 아니다. Diagram direction `LR`/`TB`나 label 방향을 runtime call/ownership flow로 해석하지 않는다.
- 양방향 business wording이 필요해도 Mermaid label 하나에 양쪽 role name이 구조적으로 담기진 않는다. 중요한 role names는 companion schema/table을 검토한다.

## Keys Are Source Annotations, Not Inference

PK, FK, UK는 source schema/model 근거가 있을 때만 표시한다. 아래 예제는 source model이 세 관계 모두 non-identifying으로 정의한다는 전제로 점선을 쓴다. 식별 여부가 불명확하면 관계선을 그리지 않고 표에 확인된 key와 cardinality, 미확인 항목을 남긴다.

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

- Field 이름 `*_id`만으로 PK/FK를 추론하지 않는다.
- Mermaid key annotation은 실제 database constraint나 referential integrity를 검증하지 않는다.
- Composite PK/FK, alternate key와 multi-key attribute가 중요하면 source schema대로 정확히 표현하고 renderer에서 읽기 어려우면 schema table로 전환한다.
- Relationship cardinality와 FK presence 간 모순 여부를 별도 검토한다.

## Attributes May Be An Excerpt

ER attribute block은 entity 이해에 필요한 **selected attributes**만 보여줄 수 있다. Diagram에 없는 field가 schema에도 없다고 결론내리지 않는다.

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

예제는 current state와 history event를 분리한 **한 가지 source model**이며 identifying dependence를 주장하지 않는다. Source schema가 identifying relation을 정의하면 solid relation으로 바꾼다.

- 질문과 무관한 column을 모두 복제하지 않는다.
- Attribute subset을 complete DDL/schema라고 표현하지 않는다.
- Mermaid type text는 database engine의 실제 type system을 검증하지 않는다. Exact SQL type/default/check/index가 핵심이면 schema/DDL artifact를 사용한다.

## Nullable Is Not Unknown

Recent Mermaid는 attribute type의 `?`로 optional/nullable을 표현할 수 있다.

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

- Nullable/optional이 실제 schema contract일 때만 `?`를 사용한다.
- Source에 nullability가 명시되지 않은 **unknown** 상태를 nullable로 바꾸지 않는다.
- Application-level optionality와 database `NULL` 가능 여부가 다르면 같은 marker로 압축하지 않는다.

## Entity Identity, Alias And Input Safety

Internal entity ID와 display alias를 구분한다.

- Alias 변경 후에도 relationship endpoint가 같은 entity identity를 가리키게 한다.
- Relationship statement가 source에 없는 entity를 만들지 않았는지 final entity set을 source model과 대조한다.
- Generated ER source에서 entity/relationship text를 가져올 때 quoting/escaping을 검증한다. Current Mermaid ER parser는 malformed quote를 parse failure 대신 **fragmented phantom entities**로 재해석할 수 있으므로 “parse succeeded”만으로 승인하지 않는다.
- Special character가 포함된 source name이 중요하면 actual parsed entity set과 target render를 함께 확인한다.

## Direction And Grouping Are Presentation

`direction LR/TB/...`와 recent grouping features는 readability를 조절할 수 있지만 model fact를 새로 만들지 않는다.

- 왼쪽 entity를 parent, 위쪽 entity를 owner로 자동 해석하지 않는다.
- Source-backed logical/schema domain 근거 없이 단순 proximity로 grouping을 semantic boundary처럼 쓰지 않는다.
- Portrait viewport 때문에 cardinality endpoint나 identifying relation을 바꾸지 않는다.
- Entity/relationship가 많으면 schema domain별 overview/detail이나 table split을 검토한다.

## ER Versus Other Models

- **ER Diagram**: entity grain, crow’s-foot cardinality, identifying relation와 schema-oriented attribute가 핵심.
- **Class Diagram**: type/member, inheritance/realization/composition 등 static object model이 핵심.
- **Architecture/Flowchart**: service/system dependency나 runtime flow가 핵심.
- **Table/DDL**: exact column type, constraint, default, index와 migration contract가 핵심.

Database table이 보인다고 모든 physical schema detail을 ER Diagram에 넣지 않는다.

## Renderer-Sensitive Review

ER Diagram syntax validity와 **schema/model fidelity**를 따로 검증한다.

1. 각 entity의 grain과 identity가 source model과 일치하는가.
2. 양끝 cardinality에 source 근거가 있고 min/max가 뒤집히지 않았는가.
3. Solid/dashed relation이 identifying/non-identifying 의미와 일치하는가.
4. FK만으로 identifying relation이나 ownership을 추론하지 않았는가.
5. Relationship label이 first-entity 관점에서 자연스럽고 process arrow처럼 읽히지 않는가.
6. PK/FK/UK와 nullable annotation이 실제 source contract인가.
7. Attribute excerpt를 complete schema처럼 표현하지 않았는가.
8. Alias/quoted name으로 relationship endpoint나 entity identity가 바뀌지 않았는가.
9. Parse 성공 후에도 phantom/missing entity가 없는지 source entity set과 대조했는가.
10. Exact physical schema가 질문인데 ER가 DDL/schema artifact를 대신하지 않는가.

문제가 있으면 cardinality나 key를 추론해 diagram을 완성하지 않는다. Source grain/constraint를 먼저 확인하거나 schema table/DDL로 전환한다.

## Portable Fallback

Target renderer가 ER Diagram을 안정적으로 지원하지 않으면 **entity grain, attributes excerpt 여부, keys, cardinality, identifying/non-identifying relation과 relationship label perspective**를 보존하는 schema/relation table을 사용한다. Exact physical contract가 핵심이면 authoritative DDL/schema artifact를 우선한다.
