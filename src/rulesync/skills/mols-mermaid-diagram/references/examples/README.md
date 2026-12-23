# Mermaid Diagram Examples

Mermaid 공식 syntax 전체 catalog 아님. **`mols-mermaid-diagram`의 local design pattern 예제 모음**임. 현재 syntax와 type·feature 지원 여부는 [Mermaid 공식 문서](https://mermaid.js.org/)와 실제 target renderer에서 확인한다.

예제 없는 Mermaid type도 Skill의 구조적 책임에 해당하고 target이 지원하면 사용 가능. 예제 있어도 target renderer 미지원 시 그대로 복사하지 않는다.

## Examples by Question

| 중심 질문 | 예제 |
| --- | --- |
| 절차·분기·ownership | [Flowchart](flowchart.md), [Swimlanes](swimlanes.md) |
| message order | [Sequence Diagram](sequence-diagram.md), [ZenUML](zenuml.md) |
| lifecycle | [State Diagram](state-diagram.md) |
| domain model·schema | [Class Diagram](class-diagram.md), [ER Diagram](er-diagram.md) |
| architecture·boundary | [Architecture](architecture-diagram.md), [C4](c4-diagrams.md), [Block Diagram](block-diagram.md) |
| chronology·planning·work | [Timeline](timeline.md), [Gantt](gantt.md), [Git Graph](git-graph.md), [Kanban](kanban.md) |
| hierarchy·experience·requirements | [Mindmap](mindmap.md), [TreeView](tree-view.md), [User Journey](user-journey.md), [Requirement Diagram](requirement-diagram.md) |
| specialized relationship·sensemaking | [Packet](packet-diagram.md), [Event Modeling](event-modeling.md), [Venn](venn.md), [Ishikawa](ishikawa.md), [Wardley](wardley.md), [Cynefin](cynefin.md) |

선택한 유형 문서만 읽고 전체 예제를 한 번에 context에 넣지 않는다.

## Purpose of Examples

각 문서는 notation별 **모델이 틀리기 쉬운 local judgment와 최소 예제** 중심으로 구성한다. `Basic`, `Intermediate`, `Advanced` 같은 단계형 heading은 필요할 때만 사용하고 모든 파일에 같은 구조 강제하지 않는다.

- 최소 예제는 notation 핵심 구조와 semantic contract를 최소 요소로 보여준다.
- 확장 예제는 단순 option 추가 대신 boundary, branching, multiple actors, metadata, annotation, recovery path 또는 fidelity constraint처럼 **새 판단이 필요한 경우**에만 추가한다.
- type-specific review section은 syntax validity와 별도 확인할 semantic trap이나 renderer-sensitive acceptance를 정리한다.
- split, overview/detail 또는 zoom 예제는 정보 생략·재배치 가능하나 **원본에 없던 relationship, direction, order, participant, state, transition 또는 다른 domain fact를 추가하지 않는다.**
- 예제는 복사 시작점일 뿐. 실제 문서의 domain, terminology, evidence와 target renderer에 맞게 재설계한다.

## Upstream Changes

- 이 index는 Mermaid 전체 type 목록, support tier 또는 version matrix를 유지하지 않는다.
- 예제에 version-sensitive, beta, experimental 또는 external integration syntax 사용 시 복사 전 공식 문서와 target renderer에서 현재 지원 여부 확인한다.
- Mermaid 새 type 추가만으로 local example 자동 추가하지 않는다. 반복되는 local design 판단이나 fallback guidance 있을 때만 예제 추가한다.
- local example syntax가 upstream과 달라졌다면 현재 공식 문서에 맞게 고치거나, local value 없으면 example 축소·제거한다.
