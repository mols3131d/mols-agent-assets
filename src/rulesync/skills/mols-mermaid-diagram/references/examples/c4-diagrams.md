# C4 Diagrams

> Mermaid C4 syntax는 **experimental**이다. Syntax·property 변경 가능하므로 실제 target renderer와 최신 공식 문서를 확인한다.

**추상화 수준과 범위**를 유지하며 여러 뷰로 소프트웨어 아키텍처를 설명할 때 C4를 쓴다. Mermaid의 `C4Context`, `C4Container`, `C4Component`, `C4Dynamic`, `C4Deployment`를 구분한다.

- **Mermaid의 정적 모델 확대 단계**: Context → Container → Component
- **보조 뷰**: Dynamic, Deployment

C4 정적 계층의 Code 뷰는 Mermaid C4에서 지원하지 않는다. 질문에 필요한 뷰만 쓴다. 완전성을 위해 모든 단계를 채우거나 미지원 뷰를 임의 문법으로 만들지 않는다.

## System Context

System Context는 **대상 시스템 하나**와 직접 연결된 사람·외부 시스템을 보여준다. 내부 Container·Component로 미리 나누지 않는다.

```mermaid
C4Context
    title Data pipeline — system context
    Person(operator, "Operator", "Reviews validation results")
    System(pipeline, "Data Pipeline", "Loads, transforms, and validates data")
    System_Ext(source, "Source System", "Provides input files")

    Rel(operator, pipeline, "Reviews validation results")
    Rel(source, pipeline, "Sends source files")
```

Context에 기술·배포 노드·내부 서비스를 섞지 않는다. 내부 책임이 핵심이면 Container로 확대한다.

## Container Zoom

Container는 시스템 경계 안의 주요 앱·데이터 저장소와 책임을 보여준다. 상위 Context 전체를 반복할 필요는 없다. **직접 연결된 사람·외부 시스템과 그 관계**는 남긴다.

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

Context의 `Source System → Data Pipeline`은 확대하면 `Source System → Ingestion`처럼 끝점이 구체화될 수 있다. 원문에 없는 Container나 관계를 만들지 않는다.

## Component Zoom

Component는 **Container 하나**의 내부를 보여준다. 직접 연결된 다른 Container·사람·시스템은 맥락을 위해 남길 수 있다.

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

뷰가 달라도 같은 요소의 식별 정보와 추상화 유형은 유지한다. 설명을 위해 Container를 Component로 바꾸거나 Dynamic에서 Component를 Container로 바꾸지 않는다.

## Dynamic View

Dynamic은 확대 단계가 아닌 **기능·스토리·use case별 런타임 협력**을 보여주는 보조 뷰다. 기존 정적 모델의 수준부터 정한다. 요소의 식별 정보와 추상화 수준은 유지한다.

예제는 Container 모델을 쓴다.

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

Mermaid `RelIndex(index, ...)`의 **표시 번호는 `index`가 아닌 관계문 작성 순서로 정한다.** 원문에서 상호작용 순서를 확인한 경우에만 그 순서로 작성한다. 숫자는 C4-PlantUML 문법 호환용이므로 순서를 고치려고 바꾸지 않는다.

## Deployment View

Deployment는 **특정 환경에서 시스템·Container 인스턴스의 인프라 배치**를 보여주는 보조 뷰다. 확대 단계가 아니다. Production, staging, development 등 환경 범위부터 정한다.

예제의 운영 노드와 배치는 Container에서 추론하지 않았다. **별도 배포 자료에 근거가 있다고 가정**한다.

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

논리적 책임과 배포 위치를 구분한다. 정적 모델만으로 위치를 추론하지 않는다. 미관을 위해 배포 자료에 없는 replica·cluster·노드·환경을 만들지 않는다.

## Relationship Meaning

관계 레이블은 `uses`보다 **무엇을 제공·요청·전송하는지** 드러내는 동사를 우선한다. 화살표는 원문과 질문에 맞춰 의존성 또는 데이터 흐름으로 통일한다. 레이블은 방향에 맞춘다.

확대하면 끝점이 구체화될 수 있다. 관계를 추가하거나 방향을 뒤집지 않는다.

## Mermaid-Specific Layout

Mermaid C4에서는 요소 선언 순서가 배치에 영향을 줄 수 있다.

- 관계를 유지하며 요소 선언 순서로 배치를 조정할 수 있다. 선언 순서에서 시간·우선순위·소유권·의존성을 추론하지 않는다.
- [`C4Dynamic`](#dynamic-view)의 관계문 순서는 상호작용 순서다. 배치만 바꾸면 관계문 순서를 유지한다. 출력 번호를 원문과 대조한다.
- Mermaid C4는 `Lay_U`, `Lay_D`, `Lay_L`, `Lay_R` 등 배치문을 지원하지 않는다.
- `UpdateLayoutConfig`는 행당 도형·경계 수만 조정한다. 잘못된 범위나 과도한 요소 수를 설정으로 숨기지 않는다.
- 긴 레이블이 중요하면 버전별 줄바꿈 차이를 대상 렌더러에서 확인한다.

## Rules

- 먼저 **Mermaid가 지원하는 정적 모델 수준(Context / Container / Component)**을 정한다.
- 런타임 상호작용은 기존 정적 모델에 Dynamic을 추가해 보여준다.
- 실제 배포 위치는 환경을 정한 뒤 Deployment로 보여준다.
- 완전성을 위해 상위 뷰 전체를 반복하지 않는다. 직접 관계를 이해하는 데 필요한 보조 요소는 남긴다.
- 뷰를 바꿀 때 원문에 없는 시스템·Container·Component·배포 노드·환경·상호작용을 만들지 않는다.
- 뷰가 달라도 요소의 식별 정보와 추상화 유형을 유지한다.
- 실험적 문법은 예제보다 최신 Mermaid 공식 문서와 대상 렌더러를 우선한다.
- 실제 렌더링 전에는 C4 지원이나 출력 결과를 단정하지 않는다.

## Portable Fallback

C4 미지원 시 질문에 맞게 `architecture-beta`, flowchart, 글·표로 전환한다. C4 외형보다 **범위·경계·요소 식별 정보·관계의 의미**를 보존한다.
