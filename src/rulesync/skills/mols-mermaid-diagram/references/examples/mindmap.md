# Mindmap

> `mindmap` syntax와 version-specific feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

중심 개념 하나를 **single-root parent-child hierarchy**로 분해하거나 연관 개념을 계층화하려면 `mindmap`을 사용한다. Edge는 기본적으로 hierarchy/association을 나타내며 process transition, causality, dependency, ownership, decision rule을 자동으로 뜻하지 않는다.

실행 순서·조건 분기·handoff가 핵심이면 Flowchart/Swimlanes, shared dependency·multi-parent·cycle이면 Flowchart나 관계 table을 우선 검토한다. Directory-like literal hierarchy는 target이 지원하면 TreeView, 아니면 outline/table이 더 직접적일 수 있다.

## Basic: Source-Backed Concept Hierarchy

```mermaid
mindmap
    root((Data Quality))
        Completeness
            Missing fields
            Missing records
        Validity
            Type checks
            Domain checks
        Timeliness
            Freshness
            SLA
```

`Data Quality`를 quality dimension 셋으로 분해하고 각각 관련 concept을 둔다. `Freshness`가 `SLA`보다 먼저 실행되거나 `Missing fields`가 `Missing records`를 유발한다는 뜻은 아니다.

## Tree Fidelity

Mindmap은 tree다. Root 하나에서 시작하며 각 non-root node는 parent 하나에 속한다.

- 보기 좋은 taxonomy를 위해 source에 없는 parent-child 관계를 추가하지 않는다.
- 하나의 entity가 실제로 여러 parent에 속하거나 여러 branch가 같은 dependency를 공유한다면 억지로 한 parent를 선택하지 않는다. Shared membership 자체가 중요한 경우 Flowchart나 table처럼 multi-parent 관계를 직접 표현할 수 있는 representation을 사용한다.
- 여러 branch에 같은 label을 반복해도 renderer는 별도 node occurrence로 본다. 반복 label을 shared entity나 implicit cross-link로 해석하지 않는다.
- Cycle이나 back-reference가 핵심이면 Mindmap으로 평탄화하지 않는다.
- Root는 질문의 실제 중심 scope여야 한다. 모든 항목을 묶으려 가짜 상위 개념을 만들지 않는다.
- Source에 독립 root가 여럿이고 공통 parent가 없으면 synthetic root를 추가하지 않는다. 질문별로 mindmap을 나누거나 outline/table로 forest를 보존한다.

## Indentation Is Structure

Mindmap은 indentation으로 parent를 결정한다. Mermaid parser는 indentation이 불규칙해도 앞선 더 얕은 node를 찾아 hierarchy를 보정할 수 있다. **parse된다고 해서 의도한 hierarchy라는 뜻은 아니다**.

```mermaid
mindmap
    root((Data Reliability))
        Freshness
            Indicators
                Data age
                Last successful load
            Evidence sources
                Ingestion logs
                Warehouse watermark
        Completeness
            Indicators
                Missing rows
                Null rate
            Evidence sources
                Reconciliation report
                Contract results
```

- 한 diagram에서 depth별 indentation 폭을 일관되게 유지한다.
- 정렬을 위해 중간 indentation을 임의로 바꾸지 않는다.
- Source 편집 시 indentation change를 presentation edit로 취급하지 않는다. Parent가 바뀌는 semantic change인지 먼저 확인한다.
- Forgiving parser에 기대 모호한 indentation을 남기지 않는다. 최종 review에서 source outline을 직접 읽고 parent-child가 한눈에 보이는지 확인한다.

## Consistent Decomposition

같은 parent의 sibling은 가급적 **같은 분해 질문**에 답하게 한다. 위 예제의 `Freshness`와 `Completeness`는 같은 reliability dimension level이며 둘 다 `Indicators`와 `Evidence sources`로 다시 분해된다.

- 같은 level에서 category, owner, signal, action, status 등 다른 차원을 무작위로 섞지 않는다.
- Depth별로 decomposition criterion이 달라져도 독자가 변화를 추적할 수 있어야 한다.
- `Condition → Action`, `State → Next state`, `Actor → Handoff`처럼 parent-child만으로 실행 규칙을 암시하지 않는다. Decision/process semantics가 중요하면 관계를 직접 표현하는 diagram으로 전환한다.
- Source가 leaf를 단순 예시와 전체 열거 항목으로 구분하면 주변 prose에 구분을 보존한다. 일부 예시만 담은 branch를 완전한 taxonomy로 주장하지 않는다.

## Order And Layout Are Not Semantics

Sibling declaration order와 renderer의 spatial placement는 hierarchy 읽기를 돕는 presentation이다.

- Sibling의 좌우·상하 위치만으로 priority, chronology, rank, maturity, ownership을 추론하지 않는다.
- Source에 명시된 rank/order가 핵심이면 label, numbered field, table 등 순서를 직접 보존하는 표현도 검토한다.
- Layout engine이 branch 위치를 바꿔도 parent-child 의미는 유지돼야 한다.
- Default layout과 config precedence는 renderer/version별로 다를 수 있다. 특정 branch side, sibling geometry, 현재 spacing을 contract로 삼지 않는다. Composition이 중요하면 실제 target render를 확인한다.
- Alternate layout은 readability를 개선할 수 있지만 domain semantics를 추가하지 않는다. Target renderer 지원과 실제 결과를 확인한 뒤 presentation option으로만 사용한다.

## Shapes, Icons And Classes

Node shape, icon, CSS class는 presentation layer다. Category type, risk level, ownership 등 domain fact를 shape/color/icon 하나에만 맡기지 않는다.

Mindmap icon integration과 custom classes는 embedding host와 renderer capability에 의존할 수 있다. 필요하면 최신 공식 syntax와 target integration을 확인하고, 아이콘이나 class 없이도 hierarchy 핵심 의미가 남도록 작성한다.

## Viewport And Density

Mindmap은 root 주변으로 branch가 퍼질 수 있으므로 breadth가 커지면 portrait viewport에서 빠르게 넓어진다.

- 상위 [Mermaid Diagram Reference](../mermaid-diagrams.md)의 hierarchy readability budget에 도달하면 subtree split을 재검토한다.
- Split은 root의 질문을 보존한 overview와 source-backed subtree detail로 나눈다.
- Width를 줄이려 다른 sibling을 합치거나 parent-child 관계를 바꾸지 않는다.
- 긴 label은 핵심 concept identity만 남기고 상세 정의·근거는 companion prose/table로 옮긴다.
- Layout 강제로 의미 있는 branch가 겹치거나 지나치게 축소되면 layout tuning보다 split을 우선한다.

## Renderer-Sensitive Review

Mindmap은 syntax validity와 **hierarchy fidelity**를 따로 검증한다.

1. 질문에 맞는 root가 하나이고 가짜 umbrella concept을 만들지 않았는가.
2. 독립 root들을 source에 없는 parent로 묶지 않았는가.
3. 모든 parent-child가 source-backed hierarchy/association이며 causality·transition·dependency를 잘못 대신하지 않는가.
4. 중요한 multi-parent, shared dependency, cycle, cross-link를 tree로 강제하지 않았는가.
5. 반복 label의 node를 shared identity로 오해하게 만들지 않았는가.
6. Indentation만으로 의도한 parent-child가 명확하고 forgiving parser에 의존하지 않는가.
7. 같은 parent의 sibling이 같은 decomposition criterion을 따르는가.
8. Sibling order, branch position, shape, icon, class를 priority·chronology·ownership 등 fact로 승격하지 않았는가.
9. Source의 일부 예시를 완전한 taxonomy로 표현하지 않았는가.
10. 넓거나 깊은 hierarchy가 읽기 어려우면 layout trick보다 overview/detail split을 검토했는가.
11. Default/alternate layout, icon, class 등 renderer-sensitive 기능을 실제 target에서 읽을 수 있는가.

문제가 있어도 보기 좋은 tree를 위해 관계를 발명하지 않는다. Hierarchy facts와 representation choice를 먼저 고친다.

## Portable Fallback

Target renderer가 Mindmap을 안정적으로 지원하지 않으면 **root, parent-child와 sibling grouping**을 보존하는 indented outline이나 table로 전환한다. Shared relationship, cycle, dependency 또는 process가 핵심이면 Flowchart 등 그 관계를 직접 표현하는 representation을 사용한다.
