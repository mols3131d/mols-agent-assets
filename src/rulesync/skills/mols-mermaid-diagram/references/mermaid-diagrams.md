# Mermaid Diagram Reference

Mermaid diagram은 **관계·절차·책임·상태·시간 순서·구조** 설명에 사용한다.

## Authority

- render 가능한 type, syntax, feature는 **target renderer와 내장 Mermaid version**이 결정한다.
- 최신 Mermaid syntax, configuration, version별 feature semantics는 [Mermaid 공식 문서](https://mermaid.js.org/)에서 확인한다.
- 이 reference는 질문별 type 선택, semantic fidelity, portability, viewport composition, grouping, splitting의 local policy만 다룬다.
- [Examples](examples/README.md)는 local pattern 출발점이며 완전한 syntax catalog나 version registry는 아니다.

공식 문서에서 지원해도 target renderer의 구버전 Mermaid에 없는 기능은 사용할 수 없다. Local example에 없는 type이나 syntax도 target과 공식 문서가 지원하면 사용할 수 있다.

## Selection

1. 독자가 답할 질문을 한 문장으로 정의한다.
2. 중심 구조가 flow, ownership, message order, lifecycle, chronology, hierarchy, model, boundary 또는 specialized relationship인지 식별한다.
3. source에 명시된 relationship, direction, order, boundary를 먼저 확정한다.
4. 구조를 가장 직접 표현하는 type을 선택한다.
5. 사용자 지정 type도 질문에 맞지 않거나 target이 미지원하면 의미를 보존하는 적절한 type 또는 text/table fallback을 사용한다.
6. table이나 짧은 list가 더 명확하면 diagram을 쓰지 않는다.

## Type Families

표는 대표 선택 기준만 보여준다. Mermaid type 전체 목록이나 지원 상태는 다루지 않는다.

| 중심 구조 | 대표 type | 선택 기준 |
| --- | --- | --- |
| 절차·분기·dependency | Flowchart | 단계와 decision path가 핵심 |
| ownership·handoff | Swimlanes 또는 Flowchart | 책임 주체별 lane 분리가 유용할 때 |
| message order | Sequence, ZenUML | 호출·message 시간 순서가 핵심 |
| lifecycle | State | state와 transition이 핵심 |
| domain·schema | Class, ER | type 관계 또는 entity grain·cardinality·identifying relation이 핵심 |
| architecture·boundary | Architecture, C4, Flowchart | system boundary와 dependency 설명 시 |
| chronology·planning | Timeline, Gantt, Git Graph | 사건 순서, 기간 또는 branch history가 핵심 |
| hierarchy | Mindmap, TreeView | 방향·수치보다 계층 구조가 핵심 |
| experience·work | Journey, Requirement, Kanban | experience score, traceability 또는 work-state snapshot이 핵심 |
| specialized relationship | Block, Packet, Venn, Ishikawa, Wardley, Cynefin, Event Modeling 등 | 해당 notation이 질문을 더 직접 설명할 때 |

특정 type의 최신 declaration과 상세 문법은 local table 확장 대신 공식 문서와 target renderer에서 확인한다.

## Selection Boundaries

유사 표현은 **무엇이 load-bearing information인지**로 선택한다. 아래 항목은 선택 질문이며 새 Mermaid type 이름이 아니다.

| Selection boundary | 첫 번째 표현이 적합한 경우 | 두 번째 표현이 적합한 경우 |
| --- | --- | --- |
| Hierarchy (`Mindmap`/`TreeView`) ↔ dependency-oriented `Flowchart` | single-parent, acyclic hierarchy가 핵심 | shared dependency, multi-parent 또는 cycle이 핵심 |
| Logical topology (`Architecture`/`C4`/`Flowchart`) ↔ deployment placement | 연결 대상과 boundary가 핵심 | 배치 위치와 zone·host·artifact·replica가 핵심; target이 적절한 deployment 표현을 미지원하면 text/table fallback 검토 |
| Conceptual `ER` ↔ physical schema detail | entity grain, cardinality, identifying/non-identifying relation이 핵심 | SQL type, constraint, index, column-level contract가 핵심; 필요시 schema/table 표현 사용 |
| Process ownership (`Swimlanes`) ↔ ownership hierarchy (`Mindmap`/`TreeView`) | process 내 owner와 handoff가 핵심 | 정적 reporting, coverage 또는 ownership 구조가 핵심 |
| `Kanban` ↔ process flow (`Flowchart`/`Swimlanes`) | 현재 work state snapshot이 핵심 | ordered transition, condition 또는 handoff가 핵심 |
| `Journey` ↔ process/chronology (`Flowchart`/`Timeline`) | ordered human-experience step과 source-backed 1–5 score가 핵심; actor involvement는 source에 있을 때만 보조 정보 | 절차나 chronology가 핵심 |
| `Class` ↔ `ER` | inheritance, realization, composition, operation 등 typed relation이 핵심 | entity grain, key, cardinality, identifying relation이 핵심 |
| `Wardley` ↔ runtime architecture (`Architecture`/`C4`/`Flowchart`) | value chain과 evolution positioning이 핵심 | runtime topology와 dependency가 핵심 |
| `Timeline` ↔ `Gantt` | 사건 chronology가 핵심 | duration, overlap, dependency가 핵심 |

Selection boundary가 애매하면 syntax 추가 대신 독자가 답할 질문을 다시 좁힌다.

## Readability Budgets

아래 수치는 **문법 validity limit가 아닌 분리 재검토용 soft trigger**다. Target viewport, label 길이, renderer를 우선하며 수치 초과만으로 실패 판정하지 않는다.

| Structure / type | Review trigger | 우선 검토 |
| --- | --- | --- |
| Flowchart | decision 하나에 branch 4개 이상 | decision 분해, rule table, detail split |
| Sequence | participant 약 5개 초과, message 약 12개 초과, fragment nesting 2단계 이상 | scenario별 split, happy/failure path 분리 |
| State | transition 수가 state 수의 약 2배를 크게 초과 | lifecycle concern별 분리 |
| Hierarchy (`Mindmap`/`TreeView`) | depth 약 4 초과 또는 sibling breadth 약 5 초과 | subtree detail 분리 |
| Dependency-heavy Flowchart | node 약 9개 또는 edge 약 14개 초과 | subsystem detail, 반복 leaf aggregate |
| Gantt | task 약 12개 초과 | phase overview + sub-plan |
| Kanban | column 약 5개 또는 visible card 약 12개 초과 | backlog aggregate, board 분리 |
| Journey | stage 약 6개 초과 | journey phase 분리 |

표에 없는 type도 관계 추적, label 식별 또는 핵심 질문 유지가 어려워지면 같은 원칙을 적용한다.

## Compatibility

- portable documentation은 target 지원이 확실한 단순 type과 syntax를 우선한다.
- beta, experimental, external integration 또는 최신 추가 syntax는 실제 target renderer에서 확인한다.
- package 설치 version, 공식 문서 version, embedding product의 renderer version이 같다고 가정하지 않는다.
- 지원 확인이 어렵고 portability가 중요하면 같은 의미의 범용 Mermaid type이나 text/table fallback을 사용한다.
- fallback은 모양보다 **relationship, order, boundary와 핵심 질문의 의미**를 보존한다.

## Semantic Fidelity

Diagram의 edge, 위치, notation은 사실 주장으로 읽힐 수 있다.

- relationship와 dependency의 존재·방향을 source 근거보다 강하게 표현하지 않는다.
- chronology나 sequence 미확인 시 source 나열 순서를 실행 순서로 바꾸지 않는다.
- ER cardinality, state transition, ownership, requirement relationship은 근거가 있을 때만 구체화한다.
- Ishikawa 등 cause-oriented notation에서도 가설을 causal proof로 표현하지 않는다.
- readability용 layout, ordering, grouping은 허용하되 새 domain semantics를 만들지 않는다.
- 필요한 추론은 source fact와 구분해 표시한다.

## Semantic Compression

복잡도 축소 시 domain fact를 임의 삭제하지 말고 다음 순서로 검토한다.

1. 의미 없는 decoration과 중복 presentation을 먼저 제거한다.
2. exact duplicate는 **identity, responsibility, ownership, state, provenance, boundary, relationship 중 독립 의미가 남지 않을 때만** 병합한다.
3. 개별 identity가 핵심이 아닌 반복 leaf group은 의미를 보존하는 aggregate로 축약하고 묶은 대상을 밝힌다.
4. 핵심 질문에 직접 기여하지 않는 cross-cutting detail은 note, table 또는 detail diagram으로 옮긴다.
5. 그래도 관계 추적이 어려우면 overview와 detail로 분리한다.

Layout상 가깝다는 이유만으로 edge를 삭제하지 않는다. Mermaid position은 renderer에 따라 달라지므로 source에 relationship을 명시한다.

## Editing Existing Mermaid

기존 source 구조 재작성 시 semantic layer와 presentation layer를 구분한다.

- semantic layer는 entity·participant·state, relationship, 의미 있는 direction/order, guard·fragment, cardinality, boundary, quantitative label을 포함한다.
- theme, `classDef`, decorative style, declaration order, layout hint를 domain fact로 자동 해석하지 않는다. 사용자나 local convention이 보존을 요구하면 유지한다.
- source의 `LR`/`TB` 등 direction을 chronology나 causality로 임의 해석하지 않는다.
- structural simplification이 해석에 영향을 주면 결과와 함께 **merged / collapsed / omitted** 항목을 짧게 보고한다. 단순 label edit에는 보고를 요구하지 않는다.
- 구조 축소 후 source에 없던 relationship, order, boundary 또는 state가 생기지 않았는지 재확인한다.

## Syntax Safety

공통 규칙을 모든 diagram grammar에 강제하지 않는다.

- declaration, relationship, block, escaping은 **선택한 type의 현재 grammar**로 확인한다.
- grammar가 implicit participant, node 또는 state declaration을 허용하면 별도 선행 선언을 요구하지 않는다. 명시 선언은 alias, order, metadata 또는 readability에 실익이 있을 때 사용한다.
- `end`, braces, indentation 등 block delimiter는 해당 type이 요구하는 범위에서만 닫힘을 확인한다.
- punctuation, Markdown text, Unicode는 해당 type의 quoting·escaping 규칙을 따른다.
- 다른 diagram type의 arrow, shape, frontmatter 또는 config syntax가 호환된다고 가정하지 않는다.
- 신규·실험적 syntax가 중요하면 기억에 의존하지 말고 공식 문서와 target renderer에서 확인한다.
- setup failure와 syntax failure를 구분한다. 상세 절차는 [Verification](mermaid-verification.md)을 따른다.

## Viewport Composition

기본 reading surface는 **width:height가 약 3:4인 portrait viewport**로 가정한다. Desktop과 mobile의 과도한 폭 사용을 피하기 위한 composition 기준이며 diagram 자체의 aspect ratio나 고정 pixel 크기를 요구하지 않는다.

- 전체 diagram을 한 viewport에 맞춰 축소할 필요는 없다. Vertical scroll을 정상 reading flow로 허용한다.
- 동급 stage, lane, domain 또는 반복 flow는 긴 수평 chain보다 **peer group 단위로 세로로 쌓는 구성을 우선한다.**
- group 내부의 자연스러운 direction을 유지한다. 폭 축소를 위해 모든 내부 flow를 `TB`로 평탄화하지 않는다.
- horizontal scroll이나 가독성을 해치는 downscaling이 필요한 폭을 피한다. Renderer scaling으로 composition 문제를 해결하지 않는다.
- viewport preference 때문에 source가 요구하는 specific node-level relationship, direction 또는 order를 group-level 관계로 바꾸지 않는다.
- grammar나 layout engine이 원하는 상·하위 direction 조합을 안정적으로 유지하지 못하면 node나 label 압축 대신 overview/detail 또는 여러 diagram으로 분리한다.
- sequence participant, chronology, planning surface 등 정보 구조상 넓은 canvas가 필수면 portrait preference보다 semantic fidelity와 readability를 우선한다.

## Grouping And Splitting

- `subgraph` 또는 type-specific grouping은 stage, ownership, system boundary 또는 domain 등 일관된 단일 기준에 사용한다.
- boundary 간 handoff는 relationship으로 드러내고 깊은 중첩을 피한다.
- overview, detail, lifecycle, ownership이 한 화면에 섞이거나 relationship 추적이 어려우면 overview + detail로 분리한다.
- overview와 detail의 용어, 방향, 상태 이름을 일치시킨다.
- grouping syntax 지원 여부는 선택한 type과 renderer에서 확인한다.

Styling이 필요하면 [Style Policy](style-policy.md)를 따른다.

## Output Modes

| Mode | Deliverable | Verification |
| --- | --- | --- |
| Inline Markdown | fenced `mermaid` block | source review + target compatibility 확인 |
| Source Artifact | `.mmd` file | source review + renderer validation when available |
| Rendered Artifact | `.mmd` + PNG/SVG/PDF | actual render + visual review |

## Examples

Local design pattern은 [Mermaid Diagram Examples](examples/README.md)에서 필요한 문서만 읽는다. 최신 syntax와 feature availability는 공식 Mermaid 문서와 target renderer에서 재확인한다.
