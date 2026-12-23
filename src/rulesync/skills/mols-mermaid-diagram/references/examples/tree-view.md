# TreeView

> `treeView-beta` syntax와 version별 feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

repository path, file/directory 구조처럼 **source-backed literal hierarchy를 compact tree로 읽는 것**이 핵심이면 TreeView를 쓴다. Tree connector는 parent-child containment를 나타내며 dependency, execution order, ownership, process transition을 자동으로 뜻하지 않는다.

Conceptual taxonomy나 중심 개념 분해엔 Mindmap, import/call/generation 같은 cross-tree 관계가 핵심이면 Flowchart나 관계 table을 우선 검토한다.

## Basic: Literal Hierarchy

```mermaid
treeView-beta
    src/
        ingestion/
            api.py
            files.py
        quality/
            contracts.py
    tests/
        integration/
    pyproject.toml
```

TreeView renderer는 입력 node 위에 virtual `/` root를 둘 수 있다. 이 `/`는 renderer의 tree scaffold이며 실제 filesystem root, repository root, domain owner를 보장하지 않는다.

## Scope And Completeness

TreeView는 complete filesystem dump나 질문에 필요한 path만 고른 excerpt일 수 있다. 구분 없으면 숨은 sibling이나 상위 path가 없다고 오해할 수 있다.

- 해석에 필요하면 주변 prose에 complete tree인지 selected-path excerpt인지 명시한다.
- Excerpt를 complete inventory로 간주해 “다른 파일이 없다”, “이 directory에는 이 child만 있다”고 결론짓지 않는다.
- 누락 표시용으로 source에 없는 `...`, `others/` 같은 가짜 file/directory node를 추가하지 않는다. 필요하면 diagram 밖에 생략 범위를 설명한다.
- 여러 top-level entry는 virtual root 아래 forest로 표현할 수 있다. 공통 visual root를 source에 없는 실제 공통 parent로 승격하지 않는다.
- Visible `/` 때문에 fragment를 실제 root로 오해할 수 있으면 target의 current root behavior를 확인한다. 모호함이 남으면 plain tree/outline/table fallback을 우선한다.

## File And Directory Identity

Trailing `/`는 directory를 나타내는 **semantic type signal**이다. Bold label이나 folder-like appearance만 얻으려 쓰지 않는다.

- 실제 directory에만 trailing `/`를 붙이고 file에는 붙이지 않는다.
- Parser가 허용해도 filesystem-like tree에서 file 아래에 child를 중첩하지 않는다. Parent가 children을 포함하면 source도 directory/container 관계를 뒷받침해야 한다.
- 다른 directory의 같은 filename은 path별 별도 occurrence다. Label이 같다고 shared entity로 합치지 않는다.
- Generic concept hierarchy를 folder/file처럼 보이게 하려 임의로 trailing `/`를 쓰지 않는다. Mindmap이나 outline이 더 직접적일 수 있다.

## Structural Input Is Semantic

Indentation이나 box-drawing branch 위치가 TreeView hierarchy를 결정한다. Structural spacing을 단순 formatting으로 취급하지 않는다.

Indentation input은 depth별 indentation을 일관되게 유지한다.

```mermaid
treeView-beta
    docs/
        architecture/
            overview.md
        operations/
            runbook.md
```

Source tree를 그대로 읽기 좋으면 box-drawing input을 쓴다.

```mermaid
treeView-beta
docs/
├── architecture/
│   └── overview.md
└── operations/
    └── runbook.md
```

- 한 diagram의 **child hierarchy**에는 indentation이나 box-drawing 중 하나만 쓴다. Box-drawing tree의 unprefixed root/top-level line은 허용된다.
- Box-drawing branch column이 depth 계산에 쓰일 수 있으므로 미관상 branch 문자를 임의 이동하지 않는다.
- Box-drawing mode에서 일부 child만 ordinary indentation으로 바꾸는 혼합에 의존하지 않는다.
- Source의 indentation이나 branch column 변경 전 parent-child가 바뀌는 semantic edit인지 확인한다.
- 두 입력 형식이 같은 tree를 표현해야 하면 label, node type, parent-child가 일치하는지 비교한다. 시각적 유사성만 확인하지 않는다.

## Source-Backed Annotations

`##` description, highlight, icon은 hierarchy 보조용 presentation/annotation layer다. Source에 있는 purpose, generated status, 운영 note를 짧게 설명할 수 있지만 새 관계를 만들진 않는다.

아래 예시는 annotation text도 source-backed라고 가정한다.

```mermaid
treeView-beta
├── src/ ## application source
│   ├── ingestion/ ## source adapters
│   │   ├── api.py
│   │   └── files.py
│   ├── quality/ :::highlight ## validation code
│   │   ├── contracts.py
│   │   └── reconciliation.py
│   └── publishing/ ## output adapters
├── tests/
│   └── integration/ ## integration tests
├── generated/ ## generated output; do not edit manually
│   └── schema.json
└── pyproject.toml ## project/tool configuration
```

- `:::highlight`는 **해당 row를 강조**할 뿐 subtree boundary, ownership scope, security zone, critical path를 만들지 않는다.
- `##` description엔 source-backed fact만 적는다. Filename이나 directory 이름만으로 purpose, owner, generated status를 추론하지 않는다.
- Ownership coverage나 policy boundary가 핵심이면 description/highlight에만 의존하지 말고 companion table이나 적절한 diagram으로 직접 설명한다.
- Description에 `uses X`, `generated from Y`를 써도 connector가 생기지 않는다. 관계가 핵심이면 Flowchart나 companion table로 직접 표현한다.
- External icon pack이나 icon mapping은 embedding host가 지원·등록한 경우에만 쓴다. Icon 없이도 file/directory identity와 hierarchy가 읽혀야 한다.
- Color, icon, highlight 하나에 ownership, risk, state 같은 domain semantics를 맡기지 않는다.

## Order Is Not Dependency

Renderer는 선언된 tree traversal 순서로 row를 배치할 수 있지만 vertical order는 dependency나 execution sequence를 뜻하지 않는다.

- Source의 directory listing order는 필요시 보존하되 위/아래 위치를 priority, chronology, import order, runtime call order로 해석하지 않는다.
- Hierarchy를 바꾸지 않는 presentation edit면 sibling reorder가 가능하나 source가 명시한 순서는 보존한다.
- Arbitrary dependency, backlink, cross-branch 관계가 핵심이면 TreeView connector로 흉내 내지 않는다.

## Viewport And Density

TreeView는 깊을수록 indentation으로 폭이 커진다. `##` description은 긴/deep label 뒤 공통 description column 때문에 폭을 더 키울 수 있다.

- 상위 [Mermaid Diagram Reference](../mermaid-diagrams.md)의 hierarchy readability budget에 도달하면 subtree split을 재검토한다.
- 긴 description을 여러 row에 반복하기보다 label에는 path identity를 남기고 상세 purpose·policy는 companion prose/table로 이동한다.
- Width를 줄이려 실제 intermediate directory를 삭제하거나 child를 다른 parent로 옮기지 않는다.
- Complete tree가 너무 크면 source-backed subtree나 질문별 selected paths로 나누고 excerpt임을 밝힌다.
- Icon과 highlight를 늘려 density 문제를 해결하려 하지 않는다. 먼저 scope, label, annotation 양을 줄인다.

## Renderer-Sensitive Review

TreeView는 syntax validity와 **literal hierarchy fidelity**를 따로 검증한다.

1. 질문이 conceptual taxonomy 대신 TreeView에 맞는 path-like/literal hierarchy를 다루는가.
2. Virtual `/`를 실제 source root나 common owner로 오해하지 않았는가.
3. Complete tree와 excerpt 범위를 구분했는가.
4. 모든 parent-child가 source-backed containment이며 file/directory type이 trailing `/`와 일치하는가.
5. File 아래 child처럼 parser가 허용해도 source model과 모순되는 구조가 없는가.
6. Indentation이나 box-drawing column만으로 intended depth가 명확한가.
7. Child hierarchy의 structural input style을 섞어 parent 계산을 renderer 보정이나 우연한 parsing에 맡기지 않았는가.
8. Row order를 dependency, chronology, priority, runtime order로 승격하지 않았는가.
9. Highlight, description, icon이 hierarchy보다 강한 boundary·ownership·state를 암시하지 않았는가.
10. Long/deep labels와 description column 때문에 horizontal downscaling이 필요하면 scope/split을 먼저 재검토했는가.
11. Beta syntax, annotations, icon integration, root behavior가 실제 target에서 의도대로 읽히는가.

문제가 있으면 미관상 path, type, containment를 발명하지 않는다. 먼저 source scope와 representation 선택을 고친다.

## Portable Fallback

Target renderer가 TreeView를 안정적으로 지원하지 않으면 **path, file/directory identity, parent-child와 필요한 annotation**을 보존하는 plain-text box tree, indented outline 또는 table로 전환한다. Dependency나 cross-link가 load-bearing information이면 Flowchart 등 해당 관계를 직접 표현하는 representation을 사용한다.
