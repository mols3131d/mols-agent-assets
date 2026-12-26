# Flowchart

> Flowchart 최신 shape, edge, subgraph, styling과 animation syntax는 Mermaid 공식 문서와 target renderer에서 확인한다.

절차·분기·의존 경로처럼 **방향이 있는 관계**를 추적할 때 `flowchart`를 쓴다. ownership, message order, lifecycle, schema에 더 적합한 표기가 있으면 Flowchart로 통일하지 않는다.

## Basic: Decision Flow

```mermaid
flowchart LR
    input[Input] --> validate{Valid?}
    validate -->|Yes| publish[Publish]
    validate -->|No| revise[Revise]
    revise --> validate
```

`revise --> validate`는 실제 재시도·재검증을 전제한다. 그림을 닫으려고 back edge를 만들지 않는다.

## Edge Semantics First

화살표는 범용이다. 먼저 간선의 주된 의미를 정한다.

- 절차의 `A --> B`는 원문에 따른 다음 단계·순서다.
- 의존 관계는 `A --> B`가 `A depends on B`인지 `A enables B`인지 먼저 정한다.
- 인계에서 중요한 산출물·메시지·조건은 edge label에 쓴다.
- process order, data dependency, ownership escalation을 같은 무표식 화살표로 섞지 않는다.
- 배치 때문에 화살표를 뒤집지 않는다. `LR`/`TB`는 표현, 양 끝점은 의미다.
- dotted/thick/animated edge만으로 관계 유형을 만들지 않는다. 의미가 다르면 label이나 범례를 우선한다.

## Stable Node Identity

노드는 id로 식별하고 label로 표시한다.

- 다른 entity에 같은 id를 쓰지 않는다.
- 같은 entity는 label이 바뀌어도 id를 유지하면 link·style 참조가 안정적이다.
- 같은 entity를 여러 곳에 표시하려고 id를 복제하지 않는다. 반복 자체가 의미 있으면 별도 id와 설명을 쓴다.
- 경로 조정용으로 원문에 없는 중간 노드를 실제 작업처럼 명명하지 않는다.

## Decision Branches

- 분기 조건이나 결과가 다르면 간선마다 label로 구분한다.
- `Yes`/`No`는 이분법일 때만 쓴다. 원문의 `retry`, `reject`, `manual review` 등 별도 결과를 둘로 줄이지 않는다.
- 한 결정에 분기가 4개 이상이면 복합 규칙이 숨었는지 본다. 중첩 분기·규칙표·상세도로 나눌지 검토한다.
- 분기 수는 가독성 검토 기준이다. 상한으로 보고 원문의 결과를 줄이지 않는다.
- 마름모만으로 승인 권한이나 책임을 추론하지 않는다. 판단 주체가 중요하면 Swimlanes나 명시적 그룹화를 검토한다.

## Viewport-Aware Composition

기본 viewport는 width:height 약 3:4다. 각 그룹 안에서 `LR`이 자연스러워도 전체를 가로로 길게 잇지 않는다. 내부 방향을 유지한 채 동급 그룹을 세로로 쌓아 스크롤로 읽게 한다.

```mermaid
flowchart TB
    subgraph intake [Intake]
        direction LR
        receive[Receive] --> parse[Parse] --> normalize[Normalize] --> queue[Queue]
    end

    subgraph transform [Transform]
        direction LR
        read[Read] --> clean[Clean] --> enrich[Enrich] --> write[Write]
    end

    subgraph quality [Quality]
        direction LR
        inspect[Inspect] --> verify[Verify] --> record[Record] --> release[Release]
    end

    subgraph delivery [Delivery]
        direction LR
        package[Package] --> publish[Publish] --> notify[Notify] --> observe[Observe]
    end

    intake --> transform --> quality --> delivery
```

예제는 상위에 `TB`, 그룹 안에 `LR`을 쓴다. 원문에 그룹 순서가 있으면 경계 간 관계로 나타낼 수 있다. 배치 때문에 특정 노드 간 인계를 그룹 간선으로 바꾸지 않는다.

### Subgraph Direction Limitation

공식 renderer 제약상 **subgraph 안팎의 노드를 직접 이으면 내부 `direction`을 무시하고 상위 방향을 상속할 수 있다.**

- 내부 방향을 지키려고 노드 간 인계를 subgraph 간선으로 바꾸지 않는다.
- 배치가 깨지면 크기 고정이나 무리한 축소보다 개요·상세 분리를 우선한다.
- 배치 방향이 달라져도 실제 관계를 읽을 수 있어야 한다.

## Subgraph Grouping

`subgraph`는 그룹을 보여준다. 단계·책임·시스템 경계는 원문이 정한다.

- Stage grouping — 원문에 실제 단계가 있을 때
- Ownership grouping — 책임 주체가 다를 때. 인계가 핵심이면 Swimlanes가 더 적합한지 먼저 본다.
- System grouping — 원문에 논리적 하위 시스템이 있을 때. 배치만으로 network/trust/deployment 경계를 추론하지 않는다.
- Layout wrapper — 가독성만을 위한 그룹. label·설명으로 실제 경계를 암시하지 않는다.
- 같은 계층에서 단계·팀·상태 등 분류 기준을 섞지 않는다.

### Grouping By Pipeline Stage

```mermaid
flowchart LR
    subgraph ingest[Ingestion]
        source[Read files] --> parse[Parse records]
    end

    subgraph transform[Transformation]
        clean[Clean fields] --> model[Build model]
    end

    subgraph publish[Publication]
        validate[Validate output] --> publish_result[Publish dataset]
    end

    parse --> clean
    model --> validate
```

### Grouping By Ownership

```mermaid
flowchart TB
    subgraph client[Client]
        request[Submit request]
    end

    subgraph service[Pipeline Service]
        accept[Accept request] --> run[Run pipeline]
    end

    subgraph reviewer[Review Team]
        inspect[Inspect result] --> approve{Approve?}
    end

    request --> accept
    run --> inspect
    approve -->|No| run
    approve -->|Yes| complete[Complete]
```

책임이 부차적일 때 적합하다. lane이 핵심이면 Swimlanes를 쓴다.

## Splitting A Large Flowchart Package

큰 flowchart는 임의로 반분하지 않고 원문의 동급 책임 영역별로 개요와 상세를 구성한다.

### Before: Four Equal Areas In One Diagram

```mermaid
flowchart LR
    subgraph source[Source]
        files[Files] --> intake[Intake]
    end

    subgraph transform[Transform]
        normalize[Normalize] --> enrich[Enrich]
    end

    subgraph quality[Quality]
        check[Check] --> decide{Pass?}
        decide -->|No| quarantine[Quarantine]
    end

    subgraph delivery[Delivery]
        package[Package] --> publish[Publish]
    end

    intake --> normalize
    enrich --> check
    decide -->|Yes| package
```

### After: Overview

```mermaid
flowchart LR
    source[Source] --> transform[Transform]
    transform --> quality[Quality]
    quality -->|Pass| delivery[Delivery]
```

개요는 실제 경계와 주요 인계를 묶을 수 있다. 없는 피드백 경로·분기·의존성을 추가하지 않는다. 조건부 결정은 `quality -->|Pass| delivery`처럼 조건을 남긴다.

### After: Detail Diagrams

내부 관계를 보존해 영역별 상세도로 나눈다. 개요 노드와 상세 제목·용어를 맞춘다. 분할 후 경계를 넘는 간선의 양 끝점과 방향을 대조한다.

## Specialized Shapes

도메인 이해에 도움이 될 때만 도형을 쓴다.

```mermaid
flowchart LR
    source@{ shape: doc, label: "Source files" }

    subgraph ingestion [Ingestion]
        staging@{ shape: datastore, label: "Staging store" }
        validate{Contracts pass?}
        quarantine@{ shape: datastore, label: "Quarantine" }
    end

    subgraph serving [Trusted serving]
        warehouse@{ shape: cyl, label: "Warehouse" }
        publish@{ shape: doc, label: "Published dataset" }
    end

    source -->|Raw records| staging
    staging -->|Validation input| validate
    validate -->|No · evidence retained| quarantine
    quarantine -->|Corrected records| staging
    validate -->|Yes · approved batch| warehouse
    warehouse --> publish
```

- 도형으로 document/store/decision 등을 구분하려면 원문이나 기존 표기 근거가 필요하다.
- general shape 문법 미지원 시 관계를 보존해 bracket/standard shape로 바꾼다.
- 도형만으로 신뢰·가변·성공 여부를 단정하지 않는다.

## Styling And Animation

기본 theme을 유지한다. label, shape, border, line으로 먼저 구분한다.

```mermaid
flowchart LR
    blocked([Blocked]) --> review{Review}
    review -->|Revise| working[Working]
    review -->|Pass| ready((Ready))

    classDef critical stroke-width:3px,font-weight:bold
    classDef pending stroke-dasharray:5 3
    classDef success stroke-width:3px

    class blocked critical
    class review pending
    class ready success
```

색상이 필수면 [Mermaid Diagram Style Policy](../style-policy.md)의 escalation 규칙에 따라 최소한만 쓴다. 색상 없이도 label과 shape로 의미를 전달해야 한다.

Edge ID/animation은 renderer가 지원하고 상호작용에 유용할 때만 쓴다.

```mermaid
flowchart LR
    source input@==> check{Check}
    check success@==>|Pass| result[Result]
    check failure@-.->|Fail| retry[Retry]

    input@{ animate: true, animation: fast }
    success@{ animate: true, animation: fast }
    failure@{ animate: true, animation: slow }
```

- animation은 강조용이다. runtime activity, throughput, retry frequency, liveness의 증거가 아니다.
- animation 없이도 간선의 존재·방향·조건과 핵심 경로가 보여야 한다.
- 이식용 문서에서는 animation 생략을 우선한다.

## Renderer-Sensitive Review

문법과 관계 보존을 따로 검증한다.

1. 절차·분기·의존성 질문에 대한 Flowchart의 적합성
2. 주된 간선 의미의 일관성과 예외 관계의 label 구분
3. 모든 간선의 존재와 방향에 대한 근거
4. 근거 없이 조건·결과를 이분법이나 Yes/No로 축약한 곳
5. back edge가 실제 retry/loop인지 여부
6. 노드 id의 안정성과 서로 다른 entity 구분
7. 실제 단계·책임·시스템 경계와 layout wrapper 구분
8. subgraph 방향 제약에 따른 끝점 변경 여부
9. 도형·style·animation을 사실로 과대 해석한 곳
10. 분할 후 조건·방향·경계·영역 간 인계 보존
11. 과밀 시 간선 삭제·label 축약으로 숨기지 않고 관심사별 분할 검토

## Portable Fallback

기능 미지원 시 **노드 식별·관계·방향·분기 조건·실제 그룹**을 보존한 단순 Flowchart 문법을 먼저 쓴다. 그림이 부적합하거나 관계가 너무 많으면 순서 목록·결정표·의존 관계표를 쓴다.
