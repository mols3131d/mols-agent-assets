# Mermaid Diagram Reference

Mermaid로 관계·절차·책임·상태·시간 순서·구조를 설명한다.

## Authority

- 지원 유형·문법·기능은 **대상 renderer와 내장 Mermaid 버전**이 결정한다.
- 최신 문법·설정과 버전별 기능의 의미는 [Mermaid 공식 문서](https://mermaid.js.org/)에서 확인한다.
- 여기서는 유형 선택·의미 보존·이식성·화면 구성·그룹화·분할 기준만 다룬다.
- [Examples](examples/README.md)는 설계 참고용이다. 전체 문법이나 버전을 망라하지 않는다.

공식 문서에 있어도 대상 버전이 지원하지 않으면 쓸 수 없다. 로컬 예제가 없어도 대상과 공식 문서가 모두 지원하면 쓸 수 있다.

## Selection

1. 중심 구조를 찾는다(flow, ownership, message order, lifecycle, chronology, hierarchy, model, boundary, specialized relationship).
2. 원문에 명시된 관계·방향·순서·경계를 먼저 확정한다.
3. 사용자가 지정해도 질문에 맞지 않거나 대상이 지원하지 않으면 의미가 같은 다른 유형이나 글·표로 바꾼다.
4. 표나 짧은 목록이 더 명확하면 다이어그램을 쓰지 않는다.

## Type Families

대표 선택 기준만 다룬다. 전체 목록이나 지원 현황은 제외한다.

| 중심 구조 | 대표 유형 | 선택 기준 |
| --- | --- | --- |
| 절차·분기·dependency | Flowchart | 단계와 분기 경로 |
| ownership·handoff | Swimlanes 또는 Flowchart | 책임 주체별 lane 분리 |
| message order | Sequence, ZenUML | 호출·메시지의 시간 순서 |
| lifecycle | State | 상태와 전이 |
| domain·schema | Class, ER | type 관계 또는 entity grain, cardinality, identifying relation |
| architecture·boundary | Architecture, C4, Flowchart | system boundary와 dependency |
| chronology·planning | Timeline, Gantt, Git Graph | 사건 순서, 기간, branch history |
| hierarchy | Mindmap, TreeView | 방향·수치보다 계층이 중요 |
| experience·work | Journey, Requirement, Kanban | experience score, traceability, work-state snapshot |
| specialized relationship | Block, Packet, Venn, Ishikawa, Wardley, Cynefin, Event Modeling 등 | 질문에 더 직접적인 표기 |

최신 선언과 세부 문법은 이 표에 추가하지 않고 공식 문서와 대상 renderer에서 확인한다.

## Selection Boundaries

비슷한 표기는 핵심 정보로 구분한다. 비교 항목은 새 Mermaid 유형명이 아니다.

| 비교 | 왼쪽을 고를 때 | 오른쪽을 고를 때 |
| --- | --- | --- |
| Hierarchy (`Mindmap`/`TreeView`) ↔ dependency `Flowchart` | single-parent, acyclic hierarchy | shared dependency, multi-parent, cycle |
| Logical topology (`Architecture`/`C4`/`Flowchart`) ↔ deployment | 연결 대상과 경계 | 배치 위치와 zone, host, artifact, replica. 적절한 배치 표기 미지원 시 글·표 검토 |
| Conceptual `ER` ↔ physical schema | entity grain, cardinality, identifying/non-identifying relation | SQL type, constraint, index, column contract. 필요 시 schema·표 사용 |
| Process ownership (`Swimlanes`) ↔ ownership hierarchy (`Mindmap`/`TreeView`) | 절차 내 owner와 handoff | 정적 reporting, coverage, ownership 구조 |
| `Kanban` ↔ process flow (`Flowchart`/`Swimlanes`) | 현재 작업 상태 | 순서가 있는 전이, 조건, handoff |
| `Journey` ↔ process/chronology (`Flowchart`/`Timeline`) | 경험 단계의 순서와 원문 근거가 있는 1–5점. 참여자는 원문에 있을 때만 보조로 표시 | 절차나 시간 순서 |
| `Class` ↔ `ER` | inheritance, realization, composition, operation 등 typed relation | entity grain, key, cardinality, identifying relation |
| `Wardley` ↔ runtime architecture (`Architecture`/`C4`/`Flowchart`) | value chain과 evolution 위치 | runtime topology와 dependency |
| `Timeline` ↔ `Gantt` | 사건 순서 | 기간, 겹침, 의존성 |

선택이 모호하면 문법을 늘리지 말고 질문을 좁힌다.

## Readability Budgets

수치는 **분리 검토 기준**이다. 문법 제한으로 쓰거나 초과만으로 실패 판정하지 않는다. 대상 viewport, label 길이, renderer를 우선한다.

| Structure / type | Review trigger | 우선 검토 |
| --- | --- | --- |
| Flowchart | decision당 branch 4개 이상 | decision 분해, rule table, 상세 분리 |
| Sequence | participant 약 5개 초과, message 약 12개 초과, fragment 중첩 2단계 이상 | 시나리오별 분할, 정상·실패 경로 분리 |
| State | 전이 수가 상태 수의 약 2배를 크게 초과 | lifecycle 관심사별 분리 |
| Hierarchy (`Mindmap`/`TreeView`) | depth 약 4 초과 또는 sibling breadth 약 5 초과 | subtree detail 분리 |
| Dependency-heavy Flowchart | node 약 9개 또는 edge 약 14개 초과 | subsystem detail, 반복 leaf aggregate |
| Gantt | task 약 12개 초과 | phase overview + sub-plan |
| Kanban | column 약 5개 또는 visible card 약 12개 초과 | backlog aggregate, board 분리 |
| Journey | stage 약 6개 초과 | journey phase 분리 |

다른 유형도 관계 추적, label 식별, 핵심 질문 유지가 어려우면 같은 기준을 적용한다.

## Compatibility

- 이식용 문서는 대상이 확실히 지원하는 단순한 유형·문법을 우선한다.
- beta, experimental, 외부 연동, 최신 문법은 대상 renderer에서 확인한다.
- 설치 패키지·공식 문서·호스트 내장 renderer의 버전을 구분한다.
- 지원이 불확실하고 이식성이 중요하면 같은 의미의 범용 Mermaid 유형이나 글·표를 쓴다.
- 대안은 모양보다 관계·순서·경계와 핵심 질문의 의미를 보존한다.

## Semantic Fidelity

간선·위치·표기는 사실로 읽힐 수 있다.

- 관계·의존성의 존재와 방향은 원문 근거만큼만 표현한다.
- 시간·실행 순서가 불분명하면 나열 순서를 실행 순서로 옮기지 않는다.
- ER cardinality, state transition, ownership, requirement relationship은 근거가 있을 때만 구체화한다.
- Ishikawa 등 원인 분석에서도 가설을 인과의 증거로 쓰지 않는다.
- 가독성을 위해 배치·순서·그룹을 바꿔도 새 의미를 만들지 않는다.
- 필요한 추론은 원문 사실과 구분해 표시한다.

## Semantic Compression

사실을 임의로 빼지 않고 다음 순서로 단순화를 검토한다.

1. 무의미한 장식과 중복 표현을 없앤다.
2. 완전 중복은 **identity, responsibility, ownership, state, provenance, boundary, relationship 모두 독립 의미가 없을 때만** 병합한다.
3. 개별 식별이 중요하지 않은 반복 leaf는 의미를 보존해 묶는다. 묶은 대상을 밝힌다.
4. 핵심 질문과 직접 무관한 공통 세부 사항은 note, 표 또는 상세도로 옮긴다.
5. 그래도 관계 추적이 어려우면 개요와 상세로 나눈다.

가깝다는 이유로 간선을 지우지 않는다. renderer마다 배치가 달라지므로 소스에 관계를 명시한다.

## Editing Existing Mermaid

구조를 다시 쓸 때 의미와 표현을 구분한다.

- 의미에는 entity, participant, state, 관계, 유의미한 방향·순서, guard, fragment, cardinality, 경계, 수량 label이 포함된다.
- theme, `classDef`, 장식, 선언 순서, layout hint를 사실로 단정하지 않는다. 사용자나 기존 규칙이 요구하면 보존한다.
- `LR`/`TB` 등 방향만으로 시간 순서나 인과를 추론하지 않는다.
- 단순화가 해석에 영향을 주면 결과와 함께 merged / collapsed / omitted 항목을 짧게 보고한다. 단순 label 수정은 보고가 필요 없다.
- 축소 후 원문에 없던 관계·순서·경계·상태가 생기지 않았는지 다시 확인한다.

## Syntax Safety

모든 유형에 같은 문법을 강제하지 않는다.

- 선언·관계·블록·escaping은 선택한 유형의 현행 문법으로 확인한다.
- participant, node, state의 암시적 선언을 허용하면 선행 선언을 강제하지 않는다. alias, 순서, metadata, 가독성에 이점이 있으면 명시한다.
- `end`, braces, 들여쓰기 등은 해당 문법에서 요구할 때만 블록 닫힘을 확인한다.
- 문장부호·Markdown·Unicode는 유형별 quoting·escaping 규칙을 따른다.
- 다른 유형의 arrow, shape, frontmatter, config 문법이 호환된다고 가정하지 않는다.
- 신규·실험 문법이 중요하면 공식 문서와 대상 renderer에서 확인한다.
- 설정 실패와 문법 오류를 구분한다. 세부 절차는 [Verification](mermaid-verification.md)을 따른다.

## Viewport Composition

기본 viewport는 **width:height 약 3:4의 세로 화면**이다. 데스크톱·모바일의 과도한 폭을 피하는 기준이다. 다이어그램의 비율이나 픽셀 크기를 고정할 필요는 없다.

- 세로 스크롤을 허용한다. 한 화면에 맞춰 축소할 필요는 없다.
- 동급 stage, lane, domain, 반복 flow는 길게 잇기보다 그룹별 세로 배치를 우선한다.
- 그룹 안에서는 자연스러운 방향을 유지한다. 폭을 줄이려고 모두 `TB`로 바꾸지 않는다.
- 가로 스크롤이나 과도한 축소가 필요한 폭은 피한다. renderer의 배율로 구성 문제를 덮지 않는다.
- 화면에 맞추려고 원문이 요구하는 노드 간 관계·방향·순서를 그룹 관계로 바꾸지 않는다.
- 문법이나 layout engine이 상·하위 방향을 안정적으로 유지하지 못하면 노드나 label을 압축하지 않는다. 개요·상세나 여러 그림으로 나눈다.
- sequence participant, 시간 순서, 계획 등으로 넓은 화면이 필수면 세로 배치보다 의미와 가독성을 우선한다.

## Grouping And Splitting

- `subgraph`나 유형별 그룹화에는 단계, ownership, 시스템 경계, 도메인 등 한 가지 기준만 쓴다.
- 경계 간 인계는 관계로 표시한다. 깊은 중첩은 피한다.
- 개요·상세·lifecycle·ownership이 섞이거나 관계 추적이 어려우면 개요와 상세로 나눈다.
- 개요와 상세의 용어·방향·상태명을 맞춘다.
- 선택한 유형과 renderer가 그룹화 문법을 지원하는지 확인한다.

스타일이 필요하면 [Style Policy](style-policy.md)를 따른다.

## Output Modes

| Mode | Deliverable | Verification |
| --- | --- | --- |
| Inline Markdown | fenced `mermaid` block | source review + target compatibility 확인 |
| Source Artifact | `.mmd` file | source review + renderer validation when available |
| Rendered Artifact | `.mmd` + PNG/SVG/PDF | actual render + visual review |

## Examples

설계 패턴은 [Mermaid Diagram Examples](examples/README.md)에서 필요한 유형만 읽는다. 최신 문법과 지원 기능은 공식 문서와 대상 renderer에서 재확인한다.
