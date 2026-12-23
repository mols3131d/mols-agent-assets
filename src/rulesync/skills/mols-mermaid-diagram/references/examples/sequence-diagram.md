# Sequence Diagram

> `sequenceDiagram` 현재 syntax와 renderer behavior는 target renderer와 Mermaid 공식 문서에서 확인한다.

participant 간 **message direction과 interaction order**가 핵심이면 `sequenceDiagram`을 사용한다. 단순 dependency topology나 책임 구조를 message sequence로 만들지 않는다.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant Store

    User->>API: Submit request
    API->>Store: Save request
    Store-->>API: Request ID
    API-->>User: Accepted
```

위→아래 message declaration이 interaction order를 결정한다. 배치 목적의 message 재정렬도 chronology를 바꾸는 semantic edit다.

## Participant Identity And Order

Participant ID와 display label을 구분하고 diagram 내 같은 participant의 stable identity를 하나로 유지한다.

- Participant declaration order는 화면의 left-to-right order를 결정할 수 있지만 business priority나 ownership rank를 뜻하지 않는다.
- Source가 actor와 system을 구분할 때만 `actor`와 `participant`를 구별해 사용한다. Shape 차이로 responsibility를 만들지 않는다.
- Message 등장만으로 participant의 ownership, deployment boundary나 long-lived dependency를 추론하지 않는다.
- 같은 display label의 서로 다른 participant가 필요하면 stable ID와 주변 설명으로 identity를 구분한다.
- participant metadata나 최근 추가된 presentation surface 사용 시 target renderer에서 실제 parse/render 결과를 확인한다.

## Message Semantics

Arrow는 source가 뒷받침하는 **sender, receiver, order와 message meaning**을 표현한다.

- Request와 response가 실제로 있을 때만 왕복 message를 만든다. 대칭을 위해 acknowledgement나 return을 추가하지 않는다.
- Solid/dotted line, arrowhead와 signal notation은 source나 local notation convention이 차이를 정의할 때만 protocol semantics로 해석한다.
- Message label에 성공 여부가 없으면 dashed return을 `success`, solid arrow를 `blocking call`로 자동 해석하지 않는다.
- Self-message는 실제 recursive/self processing interaction에만 사용한다. 단순 내부 computation을 채우는 node로 만들지 않는다.
- Actor creation/destruction은 source에 실제 lifecycle event가 있을 때만 표현한다. Participant 첫 등장만으로 `create`를, 마지막 message만으로 `destroy`를 추가하지 않는다.

## Fragments Are Behavioral Claims

`alt`, `opt`, `loop`, `par`, `critical`, `break`는 interaction behavior를 명시하는 fragment다. layout wrapper로 쓰지 않는다.

```mermaid
sequenceDiagram
    actor Operator
    participant API
    participant Validator
    participant Store

    Operator->>API: Start validation
    par Load contract
        API->>Store: Read contract
        Store-->>API: Contract
    and Scan dataset
        API->>Validator: Profile dataset
        Validator-->>API: Profile
    end

    loop Each configured rule
        API->>Validator: Evaluate rule
        Validator-->>API: Finding
    end

    critical Persist evidence
        API->>Store: Save report
        Store-->>API: Stored
        API-->>Operator: Validation complete
    option Store unavailable
        API-->>Operator: Retry later
    end
```

- `alt`/`else`는 source-backed alternative path를 표현한다. Source에 없는 guard를 만들거나 optional branch를 unconditional message로 바꾸지 않는다.
- `opt`는 실제 optional interaction에 사용한다. 단순 detail 생략을 `opt`로 표시하지 않는다.
- `loop`는 source에 반복 조건이나 단위가 있을 때만 사용한다. Message 반복 가능성 추측만으로 loop를 만들지 않는다.
- `par`는 branch의 병렬 진행 가능성을 명시한다. Branch declaration 순서를 global execution order로 읽지 않는다. Source가 unordered라는 이유만으로 parallel이라 확정하지 않는다.
- `critical`은 필수 수행 region과 conditional handling을 나타낸다. visual emphasis에 사용하지 않는다.
- `break`는 조건 발생 시 sequence 중단을 표현한다. 일반 error note나 red highlight 대용으로 쓰지 않는다.

## Activation Is Not Duration Evidence

Activation bar는 source가 해당 interaction에서 participant의 active processing을 뒷받침할 때만 사용한다.

- Activation 높이를 latency나 CPU time으로 정량 해석하지 않는다.
- `activate`/`deactivate` pair는 실제 processing scope를 보존한다. visual grouping을 위해 임의로 늘리거나 줄이지 않는다.
- Nested activation 사용 시 source가 재진입·nested call 등을 뒷받침하는지 확인한다.
- Mermaid는 inactive participant의 deactivation을 오류 처리할 수 있으므로 syntax acceptance와 semantic scope를 함께 검증한다.

## Sequence Numbering Is Presentation

지원 renderer에서는 Mermaid `autonumber`와 custom start/increment를 사용할 수 있다. 번호는 **rendered message order의 reference aid**이며 source의 immutable message ID가 아니다.

```mermaid
sequenceDiagram
    autonumber 10 0.5
    participant Client
    participant API
    participant Worker

    Client->>API: Submit job
    API->>Worker: Start processing
    Worker-->>API: Processing result
    API-->>Client: Return status
```

본문이 번호를 참조하면 diagram edit 후 numbering drift를 재확인한다. Stable cross-document identity가 필요하면 message label이나 companion table에 별도 source identifier를 둔다.

## Splitting Large Sequence Diagrams

participant나 message가 많아 interaction 추적이 어려우면 **scenario, fragment 또는 responsibility boundary** 기준으로 overview/detail을 나눈다. Split 시 source-backed interaction을 생략·재배치할 수 있지만 새 message를 만들지 않는다.

```mermaid
sequenceDiagram
    participant Source
    participant Transform
    participant Quality
    participant Delivery

    Source->>Transform: Send input
    Transform->>Quality: Send transformed data
    alt Checks pass
        Quality->>Delivery: Release approved data
    else Checks fail
        Quality-->>Transform: Request correction
    end
```

- Overview에 optional/conditional message를 남기면 guard도 보존한다.
- Failure-only detail을 happy path의 후속 sequence처럼 붙이지 않는다.
- `par` split 시 branch 간 없던 total order를 만들지 않는다.
- detail에서 participant를 생략해도 message endpoint identity를 다른 participant로 바꾸지 않는다.
- 읽기 어려우면 상위 readability trigger인 participant 약 5개, message 약 12개, fragment nesting 2단계 기준으로 split을 재검토한다. 숫자를 validity limit로 쓰지 않는다.

## Renderer-Sensitive Review

Sequence Diagram의 syntax validity와 **interaction-order fidelity**를 따로 검증한다.

1. 모든 participant identity와 message endpoint가 source와 일치하는가.
2. Declaration order가 실제 interaction order를 보존하고 배치 목적의 정렬로 chronology가 바뀌지 않았는가.
3. Request에 source에 없는 response, acknowledgement나 failure message를 추가하지 않았는가.
4. `alt`/`opt`/`loop`/`par`/`critical`/`break`가 실제 behavior를 표현하고 decoration으로 쓰이지 않았는가.
5. `par` branch를 global total order나 guaranteed simultaneity로 과해석하지 않았는가.
6. Activation이 실제 processing scope를 나타내고 latency·duration으로 읽히지 않는가.
7. Autonumber를 stable domain identity나 business sequence number로 쓰지 않았는가.
8. Actor creation/destruction을 화면 출현·소멸과 혼동하지 않았는가.
9. Overview/detail split이 condition, participant identity와 message direction을 보존하는가.
10. Target renderer에서 사용한 participant metadata, recent syntax와 nested fragment가 안정적으로 render되는가.

문제가 있으면 sequence를 자연스럽게 보이려고 message를 추가하지 않는다. Source order와 condition을 먼저 고치거나 더 직접적인 representation으로 전환한다.

## Portable Fallback

Target renderer가 Sequence Diagram을 안정적으로 지원하지 않으면 **ordinal order, sender, receiver, message와 condition/fragment context**를 보존하는 interaction table을 사용한다. Exact order보다 dependency나 procedure가 핵심이면 Flowchart/Swimlanes 등 해당 relation을 직접 표현하는 type으로 전환한다.
