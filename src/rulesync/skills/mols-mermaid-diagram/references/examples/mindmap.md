# Mindmap

> `mindmap` syntax와 version-specific feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

하나의 개념을 **단일 루트 계층**으로 나누거나 연관 개념을 계층화할 때 `mindmap`을 쓴다. 간선은 기본적으로 계층·연관성을 뜻한다. 전이·인과·의존성·책임·결정 규칙은 별개다.

실행 순서·분기·인계는 Flowchart/Swimlanes, 공유 의존성·복수 부모·순환은 Flowchart나 관계 표를 우선 검토한다. 디렉터리형 계층은 지원 시 TreeView, 그 외에는 개요·표가 더 적합할 수 있다.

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

`Data Quality`를 세 품질 차원으로 나눠 관련 개념을 묶었다. `Freshness`가 `SLA`보다 먼저 실행되거나 `Missing fields`가 `Missing records`를 유발한다는 뜻은 아니다.

## Tree Fidelity

루트는 하나다. 나머지 노드는 각각 부모가 하나다.

- 원문에 없는 부모·자식 관계를 만들지 않는다.
- 부모가 여럿이거나 의존성을 공유하면 부모를 하나로 제한하지 않는다. 복수 소속이 중요하면 Flowchart나 표로 직접 표현한다.
- 다른 가지에 같은 레이블을 써도 별도 노드다. 같은 개체나 암묵적 교차 참조로 해석하지 않는다.
- 순환·역참조가 핵심이면 Mindmap으로 단순화하지 않는다.
- 루트는 질문의 중심 개념이다. 항목을 묶으려고 상위 개념을 만들지 않는다.
- 공통 부모 없는 독립 루트에 가상 루트를 붙이지 않는다. 질문별로 나누거나 개요·표에 각 트리를 유지한다.

## Indentation Is Structure

들여쓰기가 부모를 정한다. 들여쓰기가 불규칙하면 파서가 앞에서 덜 들여쓴 노드를 찾아 보정할 수 있다. **파싱에 성공해도 계층이 틀릴 수 있다**.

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

- 깊이별 들여쓰기 폭을 통일한다.
- 정렬하려고 중간에 폭을 바꾸지 않는다.
- 들여쓰기는 단순한 서식이 아니다. 바꾸기 전에 부모가 달라지는지 확인한다.
- 파서에 기대 들여쓰기를 모호하게 두지 않는다. 최종 검토 때 원문에서 부모·자식 관계를 직접 확인한다.

## Consistent Decomposition

형제 노드는 가급적 **같은 분류 질문**에 답하게 한다. `Freshness`와 `Completeness`는 같은 수준의 신뢰성 차원이다. 둘 다 `Indicators`와 `Evidence sources`로 나뉜다.

- 같은 수준에 범주·책임자·신호·행동·상태 등을 임의로 섞지 않는다.
- 깊이별 분류 기준의 변화를 독자가 따라갈 수 있어야 한다.
- `Condition → Action`, `State → Next state`, `Actor → Handoff`처럼 계층만으로 실행 규칙을 암시하지 않는다. 결정·절차가 중요하면 이를 직접 표현하는 유형을 쓴다.
- 원문이 leaf의 예시와 전체 목록을 구분하면 본문에도 밝힌다. 예시만으로 전체 분류를 주장하지 않는다.

## Order And Layout Are Not Semantics

형제 노드의 선언 순서와 화면 배치는 계층을 읽는 보조 수단이다.

- 형제 노드의 위치만으로 우선순위·시간 순서·순위·성숙도·책임을 추론하지 않는다.
- 원문에 명시된 순위·순서가 핵심이면 레이블·번호 필드·표로도 표시할지 검토한다.
- 배치가 바뀌어도 부모·자식 관계를 유지한다.
- 기본 배치·설정 우선순위는 렌더러·버전별로 다를 수 있다. 가지 방향·형제 배치·간격을 고정값으로 보지 않는다. 구도가 중요하면 실제 출력을 확인한다.
- 대체 레이아웃은 대상 렌더러의 지원과 출력을 확인한 뒤 가독성 개선에만 쓴다. 도메인 의미를 추가하지 않는다.

## Shapes, Icons And Classes

노드 모양·아이콘·CSS 클래스는 표시용이다. 범주·위험 수준·책임 등을 모양·색상·아이콘 하나에만 맡기지 않는다.

아이콘·사용자 정의 클래스 지원은 호스트·렌더러에 따라 다를 수 있다. 필요하면 최신 공식 문법과 연동을 확인한다. 두 기능 없이도 핵심 계층을 보존한다.

## Viewport And Density

루트 주변에 가지가 많으면 세로 화면에서 폭이 빠르게 커진다.

- [Mermaid Diagram Reference](../mermaid-diagrams.md)의 계층 가독성 기준에 이르면 하위 트리 분할을 재검토한다.
- 루트 질문을 담은 개요와 원문 기반 하위 트리 상세로 나눈다.
- 폭을 줄이려고 형제 노드를 합치거나 계층을 바꾸지 않는다.
- 긴 레이블에는 개념 식별 정보만 남긴다. 정의와 근거는 본문·표로 옮긴다.
- 배치 때문에 주요 가지가 겹치거나 너무 작아지면 분할을 우선한다.

## Renderer-Sensitive Review

문법과 **계층 보존 여부**를 따로 검증한다.

1. 질문에 맞는 단일 루트와 가상 상위 개념 유무
2. 독립 루트를 원문에 없는 부모로 묶은 사례
3. 부모·자식 관계의 원문 근거와 인과·전이·의존성 오인 여부
4. 복수 부모·공유 의존성·순환·교차 참조의 왜곡 여부
5. 반복 레이블을 동일 개체로 오인할 여지
6. 파서 보정 없이 들여쓰기만으로 드러나는 부모·자식 관계
7. 형제 노드의 분류 기준 일치 여부
8. 형제 순서·가지 위치·모양·아이콘·클래스를 우선순위·시간 순서·책임으로 오인할 여지
9. 일부 예시를 전체로 오인할 여지
10. 넓거나 깊어 읽기 어려울 때 배치 조정 전 개요·상세 분할 검토
11. 대상 환경의 기본·대체 레이아웃, 아이콘, 클래스 가독성

미관을 위해 관계를 만들지 않는다. 원문의 계층과 표현 방식부터 바로잡는다.

## Portable Fallback

Mindmap 지원이 불안정하면 **루트·부모와 자식의 관계·형제 묶음**을 보존하는 들여쓴 개요나 표를 쓴다. 공유 관계·순환·의존성·절차가 핵심이면 Flowchart 등으로 직접 표현한다.
