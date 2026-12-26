# Mermaid Diagram Style Policy

Mermaid diagram style은 **관계·책임·상태·경계와 핵심 경로를 빠르게 읽게 하는 수단**. Structure, position, shape, line과 label을 color보다 먼저 사용한다.

## Priority

```text
structure → position → shape → line → label → typography → color
```

앞 단계로 충분히 구분되면 뒤 단계는 추가하지 않는다.

## Editing Existing Work

다음 우선순위를 따른다.

```text
explicit user instruction → local source convention → document convention → project convention → this policy
```

- 요청 목적에 필요한 최소 범위만 수정한다.
- 기존 direction, grouping, node order, naming, theme과 visual language를 불필요하게 바꾸지 않는다.
- 정책 준수용 전면 재스타일링이나 정규화를 하지 않는다.
- 판단이 어렵거나 의미를 유지하면서 강조를 바꿀 수 없으면 기존 표현을 보존한다.

## Theme

- 사용자 요청 없으면 `theme`, `look`, `themeVariables`를 지정하지 않는다.
- 문서와 renderer가 선택한 active theme을 따른다.
- custom theme은 `base` theme과 concrete `themeVariables`가 필요하다고 본다.
- light/dark 미검증 고정 fill, background와 text color를 portable documentation에 넣지 않는다.
- `success`, `warning`, `danger`를 Mermaid 내장 semantic color로 가정하지 않는다.

## Semantic Intent

Intent는 Mermaid token이 아닌 skill-level instruction.

| Intent | Meaning | Default non-color expression |
| --- | --- | --- |
| `primary` | 핵심 요소·경로 | 굵은 border 또는 line, 짧은 핵심 label |
| `secondary` | 일반 요소 | active theme 기본 style |
| `muted` | 보조·참고 | 의미가 바뀌지 않을 때만 점선 테두리나 점선 연결 |
| `external` | 외부 actor·system | boundary 밖 배치 + dashed border |
| `selected` | 현재 검토 대상 | 굵은 border + 명시적 label |
| `success` | 완료 | terminal shape + 상태 label |
| `warning` | 검토·대기 | decision/note shape + 상태 label |
| `danger` | 실패·차단 | stop/terminal shape + 상태 label |

색상 없이도 intent가 읽혀야 한다.

## Focal Emphasis

- strong emphasis는 보통 focal element나 path 하나에 사용한다. 둘이면 비교나 긴장이 핵심 질문에 직접 기여해야 한다.
- 3개 이상 모두 강하게 강조해야 하면 `classDef` 확장보다 핵심 질문, grouping 또는 diagram 분리 필요성을 먼저 검토한다.
- 강조로 기존 semantic difference를 빠르게 찾게 한다. 강조 자체로 새 중요도나 상태를 만들지 않는다.

## Structural Styling

- 핵심 경로는 source 순서와 layout 방향대로 자연스럽게 읽히게 배치한다.
- system, domain, team 또는 phase 경계는 의미 있는 boundary나 `subgraph`로 표현한다.
- 외부 요소는 내부 boundary 밖에 둔다.
- 결정, 시작·종료, 저장소에는 의미에 맞는 shape을 사용한다.
- 주요 flow는 solid arrow, optional·asynchronous·external dependency는 필요시 dashed/dotted edge를 사용한다.
- edge label에 condition, message, handoff 또는 relationship 의미를 쓴다.
- 상태는 `Ready`, `Blocked`, `Pending`처럼 text로 직접 표시한다.
- 긴 설명은 node 대신 diagram 주변 prose나 note에 둔다.

## Minimal Class Pattern

```mermaid
flowchart LR
    source[Source] --> review{Review}
    review -->|Approved| publish([Published])
    review -->|Changes required| revise[Revise]
    external[External dependency] -.-> review

    classDef primary stroke-width:3px,font-weight:bold;
    classDef muted stroke-dasharray:4 3;
    classDef external stroke-dasharray:8 4;

    class review primary;
    class revise muted;
    class external external;
```

`fill`, `color`와 `background`를 생략해 active theme을 보존한다. Class 없이도 diagram 의미가 완전해야 한다.

## Color Escalation

다음 중 하나일 때만 explicit color를 고려한다.

1. 사용자가 brand palette나 특정 color를 요청했다.
2. shape, line과 label만으로 필요한 category 구분이 어렵다.
3. 기존 문서의 검증된 semantic palette를 이어야 한다.
4. target renderer에서 accessibility와 contrast를 확인할 수 있다.

색상 추가해도 label, shape, border 또는 line style을 유지한다. Red/green pair만으로 상태를 구분하지 않는다.

## Type Guidance

| Type | Priority | Avoid |
| --- | --- | --- |
| Flowchart | direction, grouping, shape, edge label | node마다 다른 fill |
| Swimlanes | ownership, cross-lane handoff | lane마다 장식용 color |
| Sequence | participant order, fragment, activation, notes | message마다 다른 color |
| Class | relationship notation, visibility, namespace | class마다 임의 palette |
| State | hierarchy, terminal state, guard label | 상태를 color에만 의존 |
| ER | 양끝 cardinality, 식별(`--`)·비식별(`..`), key marker, entity grouping | 강조를 위한 실선·점선 교체, entity마다 다른 fill |
| Architecture/C4 | boundary, dependency direction, external placement | vendor color를 필수 의미로 사용 |
| Gantt/Timeline | chronology, milestone, section | 장식용 gradient |
| Mindmap/TreeView | depth, indentation, concise labels | 깊이마다 고정 palette |

## Review

- active theme을 불필요하게 덮어쓰지 않았는가?
- 색상 없이도 핵심 의미가 유지되는가?
- shape, line, position과 label이 실제 semantic difference를 나타내는가?
- style보다 정보 구조를 먼저 개선했는가?
- strong emphasis가 3개 이상이면 diagram 분리나 질문 축소가 필요하지 않은가?
