# Mermaid Diagram Style Policy

관계·책임·상태·경계·핵심 경로가 한눈에 보이도록 구조·위치·도형·선·label을 색상보다 먼저 쓴다.

## Priority

```text
structure → position → shape → line → label → typography → color
```

충분히 구분되면 다음 단계는 생략한다.

## Editing Existing Work

적용 우선순위

```text
explicit user instruction → local source convention → document convention → project convention → this policy
```

- 요청에 필요한 부분만 수정한다.
- direction, grouping, node order, naming, theme, visual language는 필요할 때만 바꾼다.
- 정책만을 위한 전면 스타일 변경이나 정규화는 하지 않는다.
- 판단이 어렵거나 강조를 바꾸면 의미가 달라질 때는 기존 표현을 유지한다.

## Theme

- 사용자 요청 없이는 `theme`, `look`, `themeVariables`를 지정하지 않는다.
- 문서와 renderer가 선택한 theme을 따른다.
- custom theme에는 `base`와 구체적인 `themeVariables`가 필요하다고 본다.
- 이식용 문서에는 light/dark 미검증 고정 fill, background, text color를 넣지 않는다.
- `success`, `warning`, `danger`를 Mermaid 내장 semantic color로 가정하지 않는다.

## Semantic Intent

Intent는 스킬 지침이며 Mermaid token이 아니다.

| Intent | Meaning | Default non-color expression |
| --- | --- | --- |
| `primary` | 핵심 요소·경로 | 굵은 테두리나 선, 짧은 핵심 label |
| `secondary` | 일반 요소 | 현재 theme 기본값 |
| `muted` | 보조·참고 | 의미가 같을 때만 점선 테두리·연결 |
| `external` | 외부 actor·system | 경계 밖 배치 + dashed border |
| `selected` | 검토 대상 | 굵은 테두리 + 명시적 label |
| `success` | 완료 | terminal shape + 상태 label |
| `warning` | 검토·대기 | decision/note shape + 상태 label |
| `danger` | 실패·차단 | stop/terminal shape + 상태 label |

색상 없이도 의도가 드러나야 한다.

## Focal Emphasis

- 보통 요소나 경로 하나만 강하게 강조한다. 둘이면 비교나 긴장이 핵심 질문에 직접 기여해야 한다.
- 3개 이상을 강하게 강조해야 하면 `classDef` 확장 전에 핵심 질문·그룹화·분할 필요성을 검토한다.
- 강조는 기존 의미 차이를 드러내는 데 쓴다. 새 중요도나 상태를 만들지 않는다.

## Structural Styling

- 핵심 경로는 원문 순서와 배치 방향에 맞춘다.
- system, domain, team, phase는 의미 있는 경계나 `subgraph`로 구분한다.
- 외부 요소는 내부 경계 밖에 둔다.
- 결정, 시작·종료, 저장소에는 의미에 맞는 도형을 쓴다.
- 주요 흐름은 solid arrow로 표시한다. 선택·비동기·외부 의존성에는 필요시 dashed/dotted edge를 쓴다.
- edge label에 조건, 메시지, 인계 또는 관계를 쓴다.
- 상태는 `Ready`, `Blocked`, `Pending`처럼 글로 밝힌다.
- 긴 설명은 노드 밖 본문이나 note에 둔다.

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

`fill`, `color`, `background`를 생략해 현재 theme을 보존한다. class 없이도 의미가 온전해야 한다.

## Color Escalation

다음 중 하나일 때만 색상 지정을 검토한다.

1. 사용자의 브랜드 palette나 특정 색상 요청
2. shape, line, label만으로 필요한 범주 구분이 어려움
3. 기존 문서의 검증된 semantic palette 유지 필요
4. 대상 renderer에서 접근성과 대비 확인 가능

색상을 써도 label, shape, border 또는 line style을 유지한다. 적색·녹색만으로 상태를 구분하지 않는다.

## Type Guidance

| Type | Priority | Avoid |
| --- | --- | --- |
| Flowchart | direction, grouping, shape, edge label | node마다 다른 fill |
| Swimlanes | ownership, cross-lane handoff | lane별 장식용 색상 |
| Sequence | participant order, fragment, activation, notes | 메시지마다 다른 색상 |
| Class | relationship notation, visibility, namespace | class별 임의 palette |
| State | hierarchy, terminal state, guard label | 색상만으로 상태 구분 |
| ER | 양끝 cardinality, 식별(`--`)·비식별(`..`), key marker, entity grouping | 강조용 실선·점선 교체, entity별 다른 fill |
| Architecture/C4 | boundary, dependency direction, external placement | vendor 색상에 필수 의미 부여 |
| Gantt/Timeline | chronology, milestone, section | 장식용 gradient |
| Mindmap/TreeView | depth, indentation, concise labels | 깊이마다 고정 palette |

## Review

- 현재 theme의 불필요한 변경 여부
- 색상 없이 핵심 의미 보존 여부
- shape, line, 위치, label과 실제 의미 차이의 일치
- style에 앞서 정보 구조를 개선했는지 여부
- 강한 강조가 3개 이상이면 분할·질문 축소 필요성
