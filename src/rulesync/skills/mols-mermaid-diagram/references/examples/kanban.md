# Kanban

> `kanban` syntax와 version-specific feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

단계별 **현재 작업 상태**에는 `kanban`을 쓴다. 열은 상태를 묶을 뿐 전이·의존성·기간을 뜻하지 않는다.

절차·인계 순서는 Flowchart/Swimlanes, 기간·중첩·일정 의존성은 Gantt, 작업 계층은 계층도나 표를 우선 검토한다.

## Snapshot Scope And Completeness

Mermaid는 외부 보드와 실시간 동기화하지 않는다. 별도 생성·동기화 절차가 최신성을 보장한다는 근거가 없으면 **특정 시점의 기록**으로 본다. 상태·카드 수 해석 전에 원문과 기준 시점·범위·필터를 확정한다.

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

- 전체 보드와 질문에 필요한 카드만 담은 발췌본을 구분한다.
- 발췌본이면 본문에 카드 생략을 밝힌다. 열별 카드 수로 집중도·병목·대기열 크기를 판단하지 않는다.
- 전체 보드에서도 카드 수만으로 처리량·lead time·WIP 한도 준수·병목 원인을 추론하지 않는다. 지표·운영 정책에 별도 근거가 필요하다.
- 원문이 시작·완료 기준과 WIP 포함 상태를 정의할 때만 카드 수를 WIP로 본다. 그 외에는 표시된 카드 수다.
- 재배치해도 원문의 작업 단계는 유지한다.

## Board Is Not The Whole Kanban System

Mermaid `kanban`은 열·카드와 일부 메타데이터를 보여준다. Kanban의 **Definition of Workflow** 전체를 자동 모델링하거나 검증하지 않는다.

원문의 WIP 제어, 명시적 이동 정책, 시작·완료 기준, 서비스 수준 기대치(SLE) 등은 카드 배치만으로 전달하지 않는다. 정책·한도·지표는 본문·표나 공식 업무 시스템에 남긴다. 보드에는 표현 가능한 작업 상태만 담는다.

## Flat Column And Card Model

**열 → 카드** 한 단계다. 들여쓰기로 하위 작업, epic → story → task, 중첩 큐를 표현하지 않는다.

현재 파서는 깊이 들여쓴 항목도 같은 섹션의 동급 항목으로 볼 수 있다. 깊이로 부모·자식 관계를 판단하지 않는다.

작업 계층이 필요하면 다음 중 하나를 쓴다.

- 보드에는 단계별 대표 카드만, 티켓·원본 시스템에는 하위 작업을 둔다.
- 부모·자식 관계에는 TreeView, Mindmap이나 원문 기반 계층 표를 쓴다.
- 작업 분해와 단계 전이를 함께 설명하면 질문별로 다이어그램을 나눈다.

열·카드마다 고유 ID를 쓴다. 동명 작업도 ID를 공유하지 않는다.

## Column And Card Order

선언 순서는 **표시 순서**에 영향을 줄 뿐 업무 규칙을 만들지 않는다.

- 원문의 `Ready → In progress → Review → Done` 같은 단계 순서를 열 순서로 보존할 수 있다.
- 열이 인접해도 모든 카드에 좌→우 이동을 허용한다고 보지 않는다.
- 같은 열에서 위에 있다는 이유만으로 우선순위가 높거나 먼저 처리해야 하거나 오래된 작업으로 보지 않는다.
- 명시된 순위·순서를 지킨다. 순위가 핵심이면 번호 필드나 표도 검토한다.
- `priority`와 표시 순서는 별개다. 우선순위별 자동 정렬을 가정하지 않는다.

## Source-Backed Metadata And Traceability

`assigned`, `ticket`, `priority`는 원본 보드에서만 옮긴다. 값이 없다고 책임자·긴급도·티켓 ID를 추정하지 않는다.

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

- `assigned`는 배정 정보다. 최종 책임자·승인자·단독 책임으로 단정하지 않는다.
- `priority`는 최신 공식 문서의 값과 대상 렌더러 지원을 확인한다. 임의 enum을 만들거나 레이블 색으로 긴급도를 추정하지 않는다.
- 추적에 필요할 때만 `ticket`과 `ticketBaseUrl`을 쓴다. 가상 예시 외에는 티켓·URL을 지어내지 않는다.
- 작업 식별용 레이블에 보조 정보인 메타데이터를 반복하지 않는다.

열 이름이 단계여도 `kanban`에는 카드 간 의존성 간선이나 전이 규칙이 없다. WIP 제어·이동 정책·SLE가 핵심이면 본문·표나 공식 업무 시스템을 병행한다.

## Styling Safety

다른 유형의 `style`, `classDef`나 장식 문법도 지원한다고 가정하지 않는다. 미지원 스타일은 파싱 오류 없이 **열·카드로 인식되거나 출력에서 사라질 수 있다**. 최신 Kanban 공식 문서와 대상 출력에서 확인한 기능만 쓴다.

핵심 정보는 색상·클래스에만 맡기지 않고 먼저 메타데이터·레이블이나 별도 표현에 명시한다.

## Viewport And Density

열은 가로로, 카드는 열 안에 세로로 놓인다. 열이 많아도 세로 화면에 맞춰 단계를 바꾸거나 레이블을 읽기 어렵게 줄이지 않는다.

- [Mermaid Diagram Reference](../mermaid-diagrams.md)의 Kanban 가독성 기준에 이르면 범위·필터·분할을 재검토한다.
- 원문에 근거한 범위·팀·제품 영역·명시된 필터 등 설명 가능한 기준으로 나눈다.
- 필터로 제외한 항목을 밝힌다. 표시된 수를 전체 카드 수로 보지 않는다.
- 배치 때문에 카드의 열을 바꾸지 않는다.
- 긴 레이블·메타데이터로 세로 공간이 부족하면 레이블에는 식별 정보만 남긴다. 상세는 티켓·본문·표로 옮긴다.

## Renderer-Sensitive Review

문법과 **스냅샷의 정확성**을 따로 검증한다.

1. 기준 시점·범위·필터의 명확성
2. 전체와 발췌본 구분, 발췌 카드 수로 대기열·WIP를 추정할 위험
3. 원문의 시작·완료 기준 및 WIP 정의와 표시 범위 일치 여부
4. 열·카드 ID의 고유성, 카드 단계의 원문 일치 여부
5. 깊은 들여쓰기를 작업 계층으로 오인할 여지
6. 열·카드 순서로 근거 없는 전이·우선순위·FIFO·시간 순서를 암시할 위험
7. `assigned`, `ticket`, `priority`의 원문 근거와 책임·승인·긴급도 과장 여부
8. 열 배치만으로 의존성·전이·기간·정책을 암시할 위험
9. 넓은 보드·긴 레이블 축소 전 범위·필터·분할 재검토 여부
10. 스타일·장식의 타 유형 문법 차용 여부와 공식 문서·실제 출력 대조
11. 대상 환경의 티켓 링크·메타데이터 가독성과 사용성

카드를 임의로 옮기거나 스타일로 문제를 숨기지 않는다. 범위·원문 근거·표현부터 바로잡는다.

## Portable Fallback

Kanban 지원이 불안정하거나 범위가 너무 넓으면 **단계, 카드 식별 정보, assigned, ticket, priority, 기준 시점과 필터**를 담은 표를 쓴다. 전이·의존성이 핵심이면 Flowchart/Swimlanes/Gantt 등으로 직접 표현한다.
