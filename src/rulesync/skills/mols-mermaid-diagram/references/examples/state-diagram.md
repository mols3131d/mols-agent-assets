# State Diagram

> `stateDiagram-v2` 현재 syntax와 renderer behavior는 target renderer와 Mermaid 공식 문서에서 확인한다.

한 entity/system의 **현재 finite state와 다른 state로 전환하는 event/condition**이 핵심이면 State Diagram을 사용한다. 단순 procedure step이나 task 순서를 state로 바꾸지 않는다.

```mermaid
stateDiagram-v2
    [*] --> Detected
    Detected --> Investigating
    Investigating --> Mitigated: risk reduced
    Investigating --> Escalated: evidence missing
    Mitigated --> Resolved
    Resolved --> [*]
```

State는 순간적 action보다 지속되는 condition/mode를 나타낸다. `Investigating`이 lifecycle state가 아닌 단순 “조사한다” 작업 단계라면 Flowchart/Swimlanes가 더 정확할 수 있다.

## State Identity And Transition Evidence

State ID와 display description을 구분하고 같은 lifecycle state는 하나의 stable identity로 유지한다.

- Transition은 source가 허용하거나 관찰한 state change만 표현한다.
- Lifecycle을 보기 좋게 만들려고 source에 없는 shortcut, retry, recovery 또는 terminal transition을 추가하지 않는다.
- Transition label은 event, guard, outcome 등 source가 명시한 의미만 담는다. Mermaid label은 formal event/guard/action grammar를 검증하지 않는다.
- 다른 scope에 같은 label의 state가 있으면 identity를 명확히 한다. Display text가 같다고 state를 합치지 않는다.
- State declaration/render position은 lifecycle order, frequency, severity를 뜻하지 않는다. Transition graph가 허용된 movement를 정의한다.

## Initial And Final Pseudostates Are Semantic

`[*]`는 layout marker가 아닌 start/final pseudostate다.

- Top-level `[*] --> State`는 모델링한 lifecycle의 initial entry를 주장한다.
- `State --> [*]`는 해당 lifecycle의 final termination을 주장한다.
- Composite 내부 `[*]`는 **해당 composite scope의 local entry/final**이다. Global system start/end와 자동으로 일치하지 않는다.
- Source가 시작·종료 상태를 확정하지 않았다면 diagram 완성용으로 `[*]`를 추가하지 않는다.
- Valid entry/exit가 여럿이고 notation이 질문을 흐리면 explicit state/transition table을 병행한다.

## Choice, Fork And Join Are Strong Claims

Choice, fork/join과 concurrency는 visual decoration이 아닌 state-machine behavior다.

```mermaid
stateDiagram-v2
    state evidence_check <<choice>>
    [*] --> Received
    Received --> evidence_check
    evidence_check --> Rejected: incomplete
    evidence_check --> Approved: complete

    state Approved {
        [*] --> dispatch
        state dispatch <<fork>>
        dispatch --> BackfillActive
        dispatch --> AuditActive
        BackfillActive --> synchronize
        AuditActive --> synchronize
        state synchronize <<join>>
        synchronize --> Verified
        Verified --> [*]
    }

    Rejected --> [*]
    Approved --> [*]
```

`BackfillActive`와 `AuditActive`는 source가 concurrent lifecycle state를 정의한다는 전제다. 두 작업의 병렬 실행 절차만 있다면 Flowchart/Sequence가 더 정확할 수 있다.

- `<<choice>>`는 condition에 따라 alternative transition을 선택하는 decision point다. Source에 guard가 없으면 branch label을 발명하지 않는다.
- `<<fork>>`는 한 flow가 concurrent paths로 갈라짐을 주장한다. 단순 unordered work를 concurrency로 확정하지 않는다.
- `<<join>>`은 concurrent paths의 synchronization을 나타낸다. 여러 edge를 모으는 layout node로 사용하지 않는다.
- Composite 내부 `--` concurrency separator는 orthogonal concurrent region을 뜻하므로 section divider로 사용하지 않는다.
- Choice/fork/join pseudostate를 duration, ownership 또는 persistence가 있는 business state로 해석하지 않는다.

## Composite State Scope Must Be Preserved

Composite state는 실제 nested lifecycle/state scope가 있을 때 사용한다.

```mermaid
stateDiagram-v2
    [*] --> Intake

    state Intake {
        [*] --> Received
        Received --> Validated
        Validated --> [*]
    }

    Intake --> Processing: accepted

    state Processing {
        [*] --> Running
        Running --> Completed: result accepted
        Completed --> [*]
    }

    Processing --> Archived: processing complete
    Archived --> [*]
```

예제는 `Intake`와 `Processing`이 source-backed composite state이고 parent-level transition도 실제 model에 있다는 전제다.

- 다른 composite state의 **internal child state끼리 직접 cross-transition을 만들지 않는다.** Mermaid 공식 State Diagram도 이런 cross-composite internal transition을 지원하지 않는다.
- Internal state 이동을 parent-level transition으로 임의 승격하지 않는다. Parent transition에는 별도 source fact가 필요하다.
- Layout grouping용 composite를 추가해 nested lifecycle이 있는 것처럼 만들지 않는다.
- Local final state 도달과 parent composite 이탈 transition을 같은 사건으로 자동 합치지 않는다.

## Splitting Overview And Detail

State와 transition이 많아지면 **composite state 또는 lifecycle concern** 기준으로 overview/detail을 나눈다.

Overview에는 source가 정의한 composite state와 parent-level transition만 사용한다.

```mermaid
stateDiagram-v2
    [*] --> Intake
    Intake --> Processing: accepted
    Processing --> Archived: processing complete
    Archived --> [*]
```

Processing detail:

```mermaid
stateDiagram-v2
    [*] --> Running
    Running --> Completed: result accepted
    Completed --> [*]
```

- Child transition을 생략했다고 parent 간 새 macro transition을 발명하지 않는다.
- Detail의 local `[*]`는 composite entry/final을 나타낸다. 전체 lifecycle의 global start/end로 확대하지 않는다.
- Overview와 detail에서 같은 state 이름을 써도 zoom level과 scope를 명확히 한다.
- Split 후 recovery/terminal path가 사라져 lifecycle 해석이 강해지지 않았는지 확인한다.
- transition 수가 state 수의 약 2배를 크게 넘는다는 상위 readability trigger는 split 검토 신호일 뿐 validity limit가 아니다.

## State Versus Process

- **State Diagram**: entity의 현재 state와 가능한 transition이 핵심.
- **Flowchart/Swimlanes**: action, procedure, decision, handoff 순서가 핵심.
- **Sequence Diagram**: participant 간 message의 temporal order가 핵심.
- **Timeline**: state machine보다 timestamped event chronology가 핵심.

Action 이름을 box에 넣을 수 있다고 모든 workflow를 state machine으로 만들지 않는다.

## Layout And Renderer Review

Direction과 layout engine은 presentation이다.

- `LR`/`TB`를 lifecycle direction이나 causal strength로 해석하지 않는다.
- Viewport 때문에 composite nesting, transition topology와 concurrency semantics를 바꾸지 않는다.
- State layout은 renderer/host마다 크게 달라질 수 있으므로 exact geometry를 contract로 사용하지 않는다.
- Note 위치나 styling이 핵심 정보를 담으면 target renderer에서 결과를 확인하거나 semantic text/table로 옮긴다.

## Renderer-Sensitive Review

State Diagram의 syntax validity와 **state-machine fidelity**를 따로 검증한다.

1. 각 node가 단순 action/process step이 아닌 실제 state인가.
2. 모든 transition이 source-backed이며 source에 없는 shortcut/retry/terminal path를 만들지 않았는가.
3. Transition label을 formal guard/action semantics보다 강하게 해석하지 않았는가.
4. Top-level과 composite-local `[*]`의 scope가 올바른가.
5. Choice/fork/join/concurrent region이 decoration이 아닌 실제 behavior를 나타내는가.
6. Composite가 layout grouping용으로 발명한 것이 아닌 실제 nested lifecycle인가.
7. 다른 composite의 internal child끼리 unsupported cross-transition을 만들지 않았는가.
8. Overview/detail split이 parent transition, entry/final scope와 recovery path를 왜곡하지 않는가.
9. Render position과 direction을 chronology·frequency·severity로 해석하지 않았는가.
10. Exact procedure가 핵심인데 State Diagram이 Flowchart 역할을 대신하지 않는가.

문제가 있으면 state나 transition을 추가해 machine을 완성하지 않는다. Source lifecycle을 먼저 좁히거나 process/table representation으로 전환한다.

## Portable Fallback

Target renderer가 State Diagram을 안정적으로 지원하지 않으면 **state identity, allowed transition, trigger/condition, initial/final scope와 composite membership**을 보존하는 state-transition table을 사용한다. Action sequence가 핵심이면 Flowchart/Swimlanes로 전환한다.
