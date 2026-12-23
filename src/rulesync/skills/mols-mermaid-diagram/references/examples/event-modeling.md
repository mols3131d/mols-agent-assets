# Event Modeling

> `eventmodeling`의 현재 DSL, renderer behavior와 feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

**UI/automation → command/read model → event information flow**의 시간축 탐색이 핵심이면 `eventmodeling`을 사용한다. 단순 message sequence나 일반 process의 대체 syntax로 사용하지 않는다.

DSL은 일부 관계를 **자동 추론**한다. Declaration order, reset frame과 explicit source reference는 model semantics에 영향을 줄 수 있다.

## Basic: State Change

```mermaid
eventmodeling
    tf 01 ui IncidentUI
    tf 02 cmd CreateIncident
    tf 03 evt IncidentCreated
```

UI action → command → event 기록의 state-change slice 하나를 표현한다. Runtime call stack, latency 또는 transport protocol을 자동으로 뜻하지 않는다.

## Time Frame Identity Versus Order

Time Frame number는 diagram 전체에서 frame 구분과 explicit reference에 쓰는 **unique identifier**다. 숫자 크기는 timeline sorting key가 아니다.

- `tf 10`을 `tf 20`보다 먼저 선언할 수 있다. Declaration sequence가 timeline과 inference context를 만든다.
- 번호순으로 frame declaration을 옮기면 inferred relation이 바뀔 수 있으므로 formatting edit로 취급하지 않는다.
- 번호 변경 시 `->>` reference도 검증한다.
- 같은 entity identifier는 여러 시점에 반복될 수 있다. 이름만 보고 여러 frame occurrence를 합치지 않는다.

## Inferred Relations Need Evidence

Explicit source reference 없는 일반 frame은 주변 declaration과 swimlane context로 relation을 추론할 수 있다. Source가 relation을 뒷받침하는지 별도 확인한다.

- `UI → Command → Event` 패턴이 source-backed일 때 compact inference를 활용한다.
- 인접 declaration이 실제 information flow 없이 나열만 됐다면 inference에 맡기지 않는다.
- Frame 이동이나 entity type/namespace 변경은 inferred source를 바꿀 수 있으므로 semantic change로 review한다.
- 자동 connector를 causality proof, synchronous call 또는 guaranteed processing order로 해석하지 않는다.

## Reset Frames And Explicit Sources

`rf` / `resetframe`은 자동 inference를 끊는 **semantic break**다. 시각적 여백에 사용하지 않는다.

```mermaid
eventmodeling
    tf 01 ui IncidentUI
    tf 02 cmd CreateIncident
    tf 03 evt IncidentCreated

    rf 04 evt RecoveryRecorded
    tf 05 rmo IncidentSummary ->> 03 ->> 04
    tf 06 ui IncidentUI ->> 05
```

`RecoveryRecorded`를 이전 inferred chain에서 분리하고 read model의 source로 `IncidentCreated`와 `RecoveryRecorded`를 명시한다. 마지막 UI relation도 explicit source로 고정해 주변 declaration의 자동 inference에 의존하지 않는다.

- `rf` 뒤 새 flow를 시작할 근거가 source model에 있어야 한다.
- `->>`는 referenced Time Frame identity를 정확히 보존한다. 없거나 잘못 renumber된 frame을 가리키지 않는지 확인한다.
- Explicit source도 DSL이 허용하는 entity-type flow를 따라야 한다. Notation에 맞추려고 source model의 command/event/read-model/UI/processor 역할을 임의로 바꾸지 않는다.
- Multiple source relation은 “모두 필요”, “OR”, “AND” 같은 논리 조건을 자동 정의하지 않는다. 중요한 rule은 주변 prose나 별도 rule representation으로 설명한다.

## Entity Types And Namespaces

`ui`, `pcr`/`processor`, `cmd`/`command`, `rmo`/`readmodel`, `evt`/`event`는 역할이 다른 entity type이다. 색상처럼 바꾸지 않는다.

- Command와 Event, Read Model과 UI를 source 없이 교환하지 않는다.
- Namespace는 swimlane grouping에 영향을 주는 model identifier다. Layout용 가짜 namespace를 만들지 않는다.
- Namespace가 반복되거나 여러 type과 결합되면 target renderer에서 실제 lane grouping을 확인한다. Namespace/lane behavior는 version에 따라 달라질 수 있다.
- Swimlane의 vertical order나 spacing을 bounded context priority, ownership rank 또는 temporal duration으로 해석하지 않는다.

## Data Examples Are Not Schema Contracts

Inline data와 `data` block은 frame에 예시 정보를 붙인다.

- Example value와 schema/type declaration을 혼동하지 않는다.
- Data type marker가 있어도 renderer가 type semantics를 검증한다고 가정하지 않는다.
- Source에 없는 field를 완성된 payload처럼 채우지 않는다.
- Data detail이 timeline을 압도하면 핵심 information-flow field만 남기고 나머지는 schema/spec으로 분리한다.
- Data rendering은 version-sensitive하게 취급한다. Data example이 핵심이면 실제 target render에서 truncation, wrapping과 reference resolution을 확인한다.

## Choosing Event Modeling

Event Modeling은 일시적 구현 세부사항보다 **information change와 user-visible/read-model flow** 설명에 적합하다.

- Exact message/call order가 핵심이면 Sequence Diagram을 사용한다.
- 일반 procedure, decision, retry와 handoff가 핵심이면 Flowchart/Swimlanes를 검토한다.
- Event stream, command, read model과 automation의 관계가 핵심이면 Event Modeling을 유지한다.

## Viewport And Density

Event Modeling은 timeline이 길고 namespace/swimlane이 많을수록 넓어진다.

- 하나의 diagram에 모든 bounded context와 scenario를 넣기보다 state-change/state-view/translation 같은 질문별 slice로 나눈다.
- Width를 줄이려고 frame declaration order를 바꾸거나 inferred connector를 삭제하지 않는다.
- Inline data는 줄여도 model entity, explicit source frame과 reset boundary는 표시 공간 절약용으로 제거하지 않는다.

## Renderer-Sensitive Review

Event Modeling의 syntax validity와 **inference fidelity**를 따로 검증한다.

1. Diagram이 단순 process가 아닌 Event Modeling의 information-flow 질문에 맞는가.
2. 모든 Time Frame number가 unique하고 explicit reference가 올바른 frame을 가리키는가.
3. Declaration order와 숫자 순서를 혼동하지 않았는가.
4. Inferred relation이 source-backed이며 재배치로 의도치 않게 바뀌지 않았는가.
5. Inference를 끊을 곳에 `rf`가 있고 spacing용으로 남용하지 않았는가.
6. Explicit/multiple source `->>`가 source model의 실제 relation과 DSL의 entity-type flow를 모두 보존하는가.
7. UI, processor, command, read model과 event type을 역할에 맞게 사용했는가.
8. Namespace가 실제 model grouping이며 renderer의 현재 swimlane behavior를 확인했는가.
9. Inline/data block을 authoritative schema나 validated payload로 과해석하지 않았는가.
10. Connector와 timeline 위치를 synchronous call, latency 또는 causal proof로 해석하지 않았는가.
11. Diagram이 너무 넓으면 semantic order 변경 대신 scenario/pattern별 split을 검토했는가.

문제 있는 relation을 inference에 맡겨 숨기지 않는다. Reset, explicit source 또는 더 직접적인 representation으로 source semantics를 드러낸다.

## Portable Fallback

Target renderer가 Event Modeling을 안정적으로 지원하지 않으면 **timeframe order, entity type, event/command/read-model identity, reset boundary와 explicit source relation**을 보존하는 table 또는 Flowchart로 전환한다. Exact message sequence가 핵심이면 Sequence Diagram을 사용한다.
