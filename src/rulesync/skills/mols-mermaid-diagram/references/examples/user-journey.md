# User Journey

> `journey`의 현재 syntax와 renderer 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

목표까지의 **여정 순서**와 단계별 **경험 점수(1–5)**가 핵심이면 `journey`를 쓴다. 참여자 목록은 선택 사항이다. 원문에 근거가 있으면 작업에 표시할 수 있다.

작업마다 점수가 필수다. 원문에 없는 `3` 등을 넣지 않는다. 점수 없이 절차·인계만 다루면 Flowchart/Swimlanes를, 참여자별 정량 비교에는 원자료 표나 차트를 쓴다.

## Basic: Source-Backed Journey

```mermaid
journey
    title Incident review journey
    section Detect
        Receive alert: 3: Operator
        Open evidence: 4: Operator
    section Decide
        Understand impact: 2: Operator
        Approve recovery: 4: Operator
    section Resolve
        Confirm result: 5: Operator
```

원문에 `Detect → Decide → Resolve` 순서와 작업별 1–5점의 근거가 있다고 가정한다. 낮은 점수만으로 원인·심각도·개선 우선순위를 추론하지 않는다.

## Score Semantics

공식 문법상 점수는 작업당 **1–5** 범위의 숫자 하나다.

- 점수 해석에 필요하면 설문·인터뷰 코딩·워크숍 평가·명시적 편집자 평가 중 어떤 근거를 썼는지 본문에 밝힌다.
- 출처·척도·시점이 다른 점수를 같은 1–5 척도로 섞지 않는다.
- `1 → 5` 변화만으로 회복·개선의 원인·개입 효과를 주장하지 않는다.
- 평균·추세·분산·참여자별 정량 비교에는 작업 점수를 통계로 쓰지 않는다. 원자료와 차트·표를 쓴다.
- 파싱에 성공해도 최종 검토에서 모든 점수가 원문에 근거한 1–5점인지 확인한다.

## Actor Participation Is Not Ownership

작업 뒤 **참여자 목록**은 선택 사항이다. 목록만으로 최종 책임자·승인권·인계 방향·책임 비율을 정하지 않는다.

```mermaid
journey
    title Governed data access journey
    section Request
        Describe business need: 4: Analyst
        Classify requested data: 2: Analyst, Steward
    section Review
        Check sensitivity: 3: Steward, Security
        Resolve policy exception: 1: Analyst, Security
        Approve conditions: 4: Security
    section Provision
        Create scoped role: 3: Platform
        Verify least privilege: 2: Platform, Security
    section Use
        Run first query: 5: Analyst
        Confirm usable access: 5: Analyst, Platform
```

참여자가 여럿이어도 **점수는 작업당 하나**다. 같은 시점에 Analyst `2`, Security `4`라면 한 작업에 묶지 않는다. 원문에 근거해 관점별로 나누거나 참여자 × 단계 표·차트를 쓴다.

## Order And Sections

여정은 선언 순서로 읽는다. 원문에 근거할 때만 순서를 부여한다.

- `section`은 같은 여정 단계의 작업을 묶는다. 조직 경계·책임 lane·시스템 구성요소를 뜻하지 않는다.
- 활동선·화살표는 여정의 진행을 나타낸다. 인접 작업 간 의존성·인과·trigger까지 뜻하지 않는다.
- 폭·간격을 경과 시간·노력·중요도로 보지 않는다.
- 일부 선후만 알면 전체 순서를 지어내지 않는다. 병렬·대안 경로가 핵심이면 Flowchart나 Swimlanes를 검토한다.
- as-is와 to-be 비교 시 제안한 작업을 실제 작업과 한 그림에 섞어 현재 사실처럼 보이게 하지 않는다. 별도 다이어그램이나 비교표가 더 안전하다.

## Viewport And Density

작업이 늘면 폭이, 참여자가 늘면 범례가 커진다.

- [Mermaid Diagram Reference](../mermaid-diagrams.md)의 Journey 가독성 기준에 이르면 여정 구간별 분할을 검토한다.
- 폭을 줄이려고 실제 단계나 원문의 참여자를 빼지 않는다.
- 긴 레이블에는 핵심 행동만 남긴다. 이유·근거는 본문으로 옮긴다.
- 참여자 색·범례 순서 등으로 책임이나 점수를 표현하지 않는다.

## Renderer-Sensitive Review

문법과 **경험 모델의 정확성**을 따로 검증한다.

1. 모든 작업과 실제 순서의 원문 근거
2. 각 점수의 1–5 범위와 해석 기준 일치 여부
3. 임의 점수 추가 여부
4. 참여자의 원문 근거와 책임·권한·인계로 오인할 여지
5. 공동 작업의 단일 점수를 개인별 점수로 오인할 여지
6. section을 조직·시스템 경계로 오인할 여지
7. 활동선·점수 변화만으로 의존성·회복·인과를 단정할 위험
8. 정량 비교에서 Journey 점수로 차트를 대신할 위험
9. 작업·참여자가 많아 읽기 어려울 때 축소 전 구간별 분할 검토 여부

문법에 맞춰 점수·참여자를 지어내지 않는다. 먼저 원문 근거와 표현 방식을 바로잡는다.

## Portable Fallback

Journey를 지원하지 않거나 1–5점의 근거가 없으면 **여정 구간·단계 순서·점수 근거·원문의 참여 정보**를 필요한 만큼 담은 표를 쓴다. 점수가 불필요하고 절차가 핵심이면 Flowchart/Swimlanes를 쓴다.
