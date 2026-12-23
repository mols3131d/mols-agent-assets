# Kanban

> `kanban` syntax와 version-specific feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

workflow stage별 **현재 work-state snapshot**이 핵심이면 `kanban`을 사용한다. Kanban column은 현재 상태를 묶으며, column 간 transition·dependency·duration을 자동으로 뜻하지 않는다.

Ordered process·handoff가 핵심이면 Flowchart/Swimlanes, duration·overlap·schedule dependency면 Gantt, nested work decomposition이면 hierarchy나 table을 우선 검토한다.

## Snapshot Scope And Completeness

Mermaid source는 external board와 live synchronization을 제공하지 않는다. 별도 generation/sync pipeline의 최신성 보장 근거가 없으면 **as-of snapshot**으로 취급한다. 상태나 card 수 해석 시 시점, 포함 범위, filter를 source와 함께 확정한다.

```mermaid
kanban
    ready[Ready]
        contract[Define data contract]
        recovery[Document recovery flow]
    active[In progress]
        checks[Implement contract checks]
    review[Review]
        coverage[Validate check coverage]
    done[Done]
        inventory[Inventory sources]
```

- 전체 board의 complete snapshot인지, 질문에 필요한 card만 뽑은 excerpt인지 구분한다.
- Excerpt면 누락된 card가 있음을 주변 prose에 밝히고 column별 card 수를 concentration, bottleneck, queue size 근거로 쓰지 않는다.
- Complete snapshot도 card count만으로 throughput, lead time, WIP limit 준수나 병목 원인을 추론하지 않는다. 해당 metric과 workflow policy의 별도 source가 필요하다.
- Card count를 WIP라 부르려면 source가 started/finished boundary와 WIP 포함 states를 정의해야 한다. 아니면 visible card count로 다룬다.
- 보기 좋게 card를 재배치해도 source의 실제 stage를 바꾸지 않는다.

## Board Is Not The Whole Kanban System

Mermaid `kanban`은 column, card와 일부 metadata를 시각화하는 board notation이다. Kanban의 전체 **Definition of Workflow**를 자동 모델링하거나 검증하지 않는다.

Source에 WIP control, explicit movement policy, started/finished definition, service-level expectation 등 운영상 중요한 policy가 있으면 Mermaid card 배치만으로 암시하지 않는다. 필요한 policy·limit·metric은 companion prose/table이나 authoritative work system에 남기고, diagram에는 표현 가능한 work state만 둔다.

## Flat Column And Card Model

Mermaid Kanban 구조는 **column → card** 한 단계다. Subtask, epic → story → task, nested queue를 indentation으로 표현하지 않는다.

현재 parser는 깊은 indentation을 별도 hierarchy로 보존하지 않고 같은 section의 item으로 평탄화할 수 있다. Indentation depth를 parent-child relationship으로 해석하지 않는다.

Nested work 관계가 필요하면 다음 중 하나를 사용한다.

- Kanban에는 현재 stage를 대표하는 card만 두고 subtask는 ticket/source system에 남긴다.
- Parent-child가 핵심이면 TreeView, Mindmap 또는 source-backed hierarchy table을 사용한다.
- Work decomposition과 process transition을 함께 설명해야 하면 질문별로 diagram을 분리한다.

Column ID와 card ID는 diagram 내에서 unique하게 유지한다. Label이 같아도 다른 work item끼리 ID를 공유하지 않는다.

## Column And Card Order

Declaration order는 renderer의 **visual order**에 영향을 주지만 새 workflow fact를 만들지 않는다.

- Source가 `Ready → In progress → Review → Done`처럼 ordered stages를 정의하면 column order로 보존할 수 있다.
- Column이 인접해도 모든 card가 왼쪽에서 오른쪽으로 이동 가능하다는 transition rule을 만들지 않는다.
- 같은 column에서 위에 있는 card를 위치만으로 높은 priority, 우선 처리 대상, 오래된 item으로 해석하지 않는다.
- Source에 explicit rank/order가 있으면 순서를 보존하고, rank가 핵심이면 numbered field나 table도 검토한다.
- `priority` metadata와 visual card order는 별개다. Renderer가 priority 기준으로 자동 정렬한다고 가정하지 않는다.

## Source-Backed Metadata And Traceability

`assigned`, `ticket`, `priority`는 board source가 제공하는 metadata를 옮길 때만 사용한다. Metadata 부재로 owner, urgency나 ticket identity를 추론하지 않는다.

```mermaid
---
config:
  kanban:
    ticketBaseUrl: 'https://tracker.example/items/#TICKET#'
---
kanban
    ready[Ready]
        contract[Define data contract]@{ ticket: DE-101, assigned: 'Data Steward', priority: 'High' }
        recovery[Document recovery flow]@{ ticket: DE-102, assigned: 'Platform', priority: 'Very High' }
    active[In progress]
        checks[Implement contract checks]@{ ticket: DE-103, assigned: 'Data Engineering', priority: 'Very High' }
    review[Review]
        coverage[Validate check coverage]@{ ticket: DE-105, assigned: 'QA', priority: 'High' }
    done[Done]
        inventory[Inventory sources]@{ ticket: DE-099, assigned: 'Data Engineering', priority: 'Low' }
```

- `assigned`는 source의 assignment를 보존한다. Accountable owner, approver 또는 exclusive responsibility로 자동 승격하지 않는다.
- `priority`는 현재 Mermaid Kanban 문서의 값과 target renderer 지원을 확인한다. 임의 enum을 만들거나 label 색상으로 urgency를 추론하지 않는다.
- `ticket`과 `ticketBaseUrl`은 traceability가 필요할 때만 사용한다. Synthetic example 외 실제 문서에서 존재하지 않는 ticket이나 URL을 만들지 않는다.
- Metadata를 card label에 중복 기재하지 않는다. Label은 work item을 식별하고 metadata는 보조 fact를 담는다.

Column 이름이 process step처럼 보여도 `kanban`에는 card 간 dependency edge나 transition rule이 없다. WIP control, movement policy, SLE가 핵심이면 board와 companion prose/table 또는 authoritative work system을 함께 사용한다.

## Styling Safety

다른 Mermaid type의 `style`, `classDef`나 decoration syntax가 Kanban에서도 동작한다고 가정하지 않는다. Unsupported styling input은 명확한 parse error 대신 **구조적인 column/card처럼 해석되거나 render 단계에서 유실될 수 있으므로**, 현재 공식 Kanban surface와 실제 target render에서 확인한 기능만 사용한다.

Styling으로 핵심 정보를 전달해야 하면 먼저 metadata, label 또는 별도 representation에 의미를 명시하고 색상·class에만 의존하지 않는다.

## Viewport And Density

Kanban renderer는 column을 수평 배치하고 각 column의 card를 세로로 쌓는다. Column 수에 따라 board 폭이 커져도 portrait viewport에 맞추려 card의 실제 stage를 바꾸거나 label을 읽기 어렵게 축소하지 않는다.

- 상위 [Mermaid Diagram Reference](../mermaid-diagrams.md)의 Kanban readability budget에 도달하면 scope/filter/split을 재검토한다.
- Split은 source-backed scope, team, product area, 명시된 filter 등 설명 가능한 기준으로 한다.
- Filtered board면 제외 대상을 밝히고 complete board처럼 card 수를 해석하지 않는다.
- Layout 편의를 위해 card를 다른 column으로 옮기지 않는다.
- 긴 card label과 많은 metadata로 세로 밀도가 높아지면 essential identity만 label에 남기고 detail은 ticket/prose/table로 옮긴다.

## Renderer-Sensitive Review

Kanban은 syntax validity와 **snapshot fidelity**를 따로 검증한다.

1. Snapshot의 as-of 시점, scope와 filter가 해석에 충분히 명확한가.
2. Complete snapshot과 excerpt를 구분하고 excerpt의 card count를 queue/WIP 근거로 쓰지 않았는가.
3. WIP로 표시한 범위를 source의 started/finished boundary와 WIP definition이 뒷받침하는가.
4. 모든 column/card ID가 unique하고 각 card가 source의 stage에 있는가.
5. Deeper indentation을 nested work relationship으로 오용하지 않았는가.
6. Column/card order를 source에 없는 transition, priority, FIFO 또는 chronology로 승격하지 않았는가.
7. `assigned`, `ticket`, `priority`가 source-backed이며 metadata 의미를 owner/approval/urgency로 과장하지 않았는가.
8. Kanban diagram이 표현하지 않는 dependency·transition·duration이나 workflow policy를 column proximity로 암시하지 않았는가.
9. Wide board나 long-label density로 downscaling이 필요하면 scope/filter/split을 먼저 재검토했는가.
10. Styling이나 decoration에 다른 Mermaid grammar의 syntax를 가져오지 않고 현재 공식 Kanban surface와 actual target render를 확인했는가.
11. Ticket link와 target-specific metadata rendering을 실제 target에서 읽고 사용할 수 있는가.

문제가 있으면 card를 임의로 재배치하거나 styling으로 숨기지 않는다. 먼저 snapshot scope, source facts와 representation choice를 고친다.

## Portable Fallback

Target renderer가 Kanban을 안정적으로 지원하지 않거나 board scope가 너무 넓으면 **stage, card identity, assigned, ticket, priority, as-of와 filter**를 보존하는 table로 전환한다. Transition·dependency가 load-bearing information이면 Flowchart/Swimlanes/Gantt 등 그 관계를 직접 표현하는 representation을 사용한다.
