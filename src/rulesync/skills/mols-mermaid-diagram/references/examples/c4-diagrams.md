# C4 Diagrams

> Mermaid C4 syntax는 **experimental**이다. Syntax·property 변경 가능하므로 실제 target renderer와 최신 공식 문서를 확인한다.

C4는 software architecture를 **abstraction level과 scope를 유지하며 여러 view로 설명**할 때 사용한다. Mermaid는 `C4Context`, `C4Container`, `C4Component`, `C4Dynamic`, `C4Deployment`를 지원하나 모두 같은 종류의 zoom level로 취급하지 않는다.

- **Mermaid 지원 static zoom**: Context → Container → Component
- **Supporting view**: Dynamic, Deployment

C4 core static hierarchy에는 Code level도 있으나 Mermaid C4 syntax는 별도 Code view를 지원하지 않는다. 질문에 필요한 view만 사용한다. 완전성을 위해 모든 level을 만들거나 unsupported view를 local syntax로 발명하지 않는다.

## System Context

System Context는 **하나의 software system in scope**와 직접 연결된 사람·외부 software system을 보여준다. 내부 container·component를 미리 분해하지 않는다.

```mermaid
C4Context
    title Data pipeline — system context
    Person(operator, "Operator", "Reviews validation results")
    System(pipeline, "Data Pipeline", "Loads, transforms, and validates data")
    System_Ext(source, "Source System", "Provides input files")

    Rel(operator, pipeline, "Reviews validation results")
    Rel(source, pipeline, "Sends source files")
```

Context에 technology, deployment node, 내부 service를 섞지 않는다. 내부 책임이 핵심이면 Container view로 내려간다.

## Container Zoom

Container view는 system boundary 내 주요 application·data store와 responsibility를 확대한다. 상위 Context 전체를 반복할 필요 없으나 **현재 container와 직접 관계있는 person·external system은 relationship과 함께 유지한다.**

```mermaid
C4Container
    title Data pipeline — containers
    Person(operator, "Operator", "Reviews validation results")
    System_Ext(source, "Source System", "Provides input files")

    Container_Boundary(pipeline, "Data Pipeline") {
        Container(ingest, "Ingestion", "Python", "Reads source files")
        Container(transform, "Transformation", "dbt", "Builds analytical models")
        Container(quality, "Quality Checks", "Python", "Validates contracts")
        ContainerDb(store, "Warehouse", "DuckDB", "Stores curated data")
    }

    Rel(source, ingest, "Sends source files")
    Rel(ingest, transform, "Writes staged data")
    Rel(transform, quality, "Publishes model metadata")
    Rel(quality, store, "Publishes approved result")
    Rel(operator, quality, "Reviews validation results")
```

Context의 `Source System → Data Pipeline` 관계는 zoom 후 `Source System → Ingestion`처럼 구체적 endpoint로 이어질 수 있다. Zoom 시 source 근거 없는 container·relation을 만들지 않는다.

## Component Zoom

Component view는 **하나의 container** 내부를 확대한다. Component와 직접 연결된 다른 container, person, software system은 supporting context로 유지할 수 있다.

```mermaid
C4Component
    title Quality Checks — components
    Person(operator, "Operator", "Reviews validation results")
    Container(transform, "Transformation", "dbt", "Builds analytical models")
    ContainerDb(store, "Warehouse", "DuckDB", "Stores curated data")

    Container_Boundary(quality, "Quality Checks") {
        Component(api, "Validation API", "Python", "Accepts validation requests")
        Component(engine, "Rule Engine", "Python", "Evaluates data contracts")
        Component(report, "Report Builder", "Python", "Creates validation evidence")
    }

    Rel(transform, api, "Publishes model metadata")
    Rel(api, engine, "Evaluates against contracts")
    Rel(engine, report, "Produces findings")
    Rel(report, store, "Publishes approved result")
    Rel(operator, report, "Reviews validation results")
```

같은 model의 여러 view에서 element identity와 abstraction type을 일관되게 유지한다. 설명 편의상 Container를 Component로 바꾸거나 Dynamic view에서 Component를 Container로 승격하지 않는다.

## Dynamic View

Dynamic은 static zoom level이 아닌 **기존 static model element가 특정 feature·story·use case에서 runtime에 어떻게 협력하는지** 보여주는 supporting view다. 먼저 사용할 static level을 정하고 element identity와 abstraction을 유지한다.

아래 예제는 Container model에 기반한다.

```mermaid
C4Dynamic
    title Data pipeline — validation flow
    Person(operator, "Operator")
    Container(transform, "Transformation", "dbt")
    Container(quality, "Quality Checks", "Python")
    ContainerDb(store, "Warehouse", "DuckDB")

    RelIndex(1, transform, quality, "Publishes model metadata")
    RelIndex(2, operator, quality, "Reviews validation results")
    RelIndex(3, quality, store, "Publishes approved result")
```

Mermaid `RelIndex(index, ...)`는 **`index` 인자를 sequence number로 사용하지 않는다. Relationship statement 작성 순서가 표시 번호를 결정한다.** Source로 interaction order를 확인한 경우에만 해당 순서대로 statement를 작성한다. 숫자 인자는 C4-PlantUML 호환 syntax용 값으로 보고, 번호를 바꿔 순서를 교정하지 않는다.

## Deployment View

Deployment는 static zoom level이 아닌 **특정 deployment environment에서 system/container instance가 infrastructure에 어떻게 배치되는지** 보여주는 supporting view다. Production, staging, development 등 environment scope를 먼저 명확히 한다.

아래 예제의 production node와 placement는 Container view에서 자동 추론한 정보가 아닌 **별도 deployment source가 뒷받침한다고 가정한 추가 사실**이다.

```mermaid
C4Deployment
    title Data pipeline — production deployment

    Deployment_Node(production, "Production", "Managed platform") {
        Deployment_Node(apps, "Application cluster", "Containers") {
            Container(ingest, "Ingestion", "Python", "Reads source files")
            Container(transform, "Transformation", "dbt", "Builds analytical models")
            Container(quality, "Quality Checks", "Python", "Validates contracts")
        }
        Deployment_Node(data, "Data services", "Managed storage") {
            ContainerDb(store, "Warehouse", "DuckDB", "Stores curated data")
        }
    }

    Rel(ingest, transform, "Writes staged data")
    Rel(transform, quality, "Publishes model metadata")
    Rel(quality, store, "Publishes approved result")
```

Logical responsibility와 deployment placement를 동일시하지 않는다. Static model만으로 placement를 추론하지 않는다. **보기 좋게 하려고 deployment source에 없는 replica, cluster, node 또는 environment를 발명하지 않는다.**

## Relationship Meaning

Relationship label은 단순한 `uses`보다 **무엇을 제공·요청·전송하는지** 드러내는 동사를 우선한다. Arrow 의미를 source와 질문에 맞춰 dependency 또는 data flow로 일관되게 정하고, label을 방향과 일치시킨다.

Zoom 변경 시 relationship endpoint는 더 구체적인 element로 바뀔 수 있으나 relationship을 새로 만들거나 방향을 뒤집지 않는다.

## Mermaid-Specific Layout

Mermaid C4는 fully automated layout을 사용하지 않으며 **statement order가 shape position에 영향을 줄 수 있다.** 이는 presentation layer 특성이다.

- statement order를 chronology, priority, ownership 또는 dependency semantics로 해석하지 않는다.
- readability를 위해 statement order를 조정할 수 있으나 relationship meaning은 바꾸지 않는다.
- Mermaid 공식 C4 구현은 `Lay_U`, `Lay_D`, `Lay_L`, `Lay_R` 등 layout statement를 지원하지 않는다.
- `UpdateLayoutConfig`는 row당 shape·boundary 수 조정에만 사용한다. 잘못된 scope나 과도한 element 수를 layout config로 숨기지 않는다.
- renderer version별 wrapping behavior가 다를 수 있으므로 long label이 중요하면 실제 target에서 확인한다.

## Rules

- 먼저 **Mermaid 지원 static abstraction level(Context / Container / Component)**을 정한다.
- Runtime interaction이 질문이면 기존 static model 기반으로 Dynamic을 추가한다.
- 실제 deployment placement가 질문이면 environment를 정한 뒤 Deployment를 추가한다.
- 완전성을 위해 상위 view 전체를 반복하지 않되, 현재 view의 직접 relationship 이해에 필요한 supporting element는 유지한다.
- view 변경 시 source에 없는 system, container, component, deployment node, environment 또는 interaction을 발명하지 않는다.
- 같은 model element의 identity와 abstraction type을 view 간 임의로 바꾸지 않는다.
- Mermaid C4의 statement order와 layout tuning은 presentation constraint이며 domain semantics가 아니다.
- experimental syntax의 정확한 동작은 local example 대신 최신 Mermaid 공식 문서와 target renderer를 기준으로 판단한다.
- 실제 render 미확인 시 C4 support나 visual result를 단정하지 않는다.

## Portable Fallback

Target renderer가 C4를 지원하지 않으면 질문에 맞는 `architecture-beta`, flowchart 또는 text/table 표현으로 전환한다. Fallback은 C4 notation 모양을 흉내 내기보다 **scope, boundary, element identity와 relationship meaning**을 보존한다.
