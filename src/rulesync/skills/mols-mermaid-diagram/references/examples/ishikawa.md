# Ishikawa Diagram

> `ishikawa-beta`는 새롭고 version-sensitive한 Mermaid syntax다. 현재 문법과 renderer 지원은 Mermaid 공식 문서와 target renderer에서 확인한다.

**한 결과나 문제**의 원인 후보를 범주·하위 원인으로 나눠 조사할 때 Ishikawa를 쓴다. 입증된 인과 모델, 시간 순서, 의존 그래프에는 쓰지 않는다.

## Basic: Cause Categories

```mermaid
ishikawa-beta
    Late data publication
    Process
        Manual approval delay
        Missing retry policy
    Data
        Source arrived late
        Schema changed
    Platform
        Worker unavailable
        Queue saturated
```

첫 노드는 결과·문제, 나머지는 원인 계층이다. `Process`, `Data`, `Platform`은 원문이나 조사에서 쓰는 범주로 가정한다. 모양을 갖추려고 흔한 범주를 채우지 않는다.

## Indentation Owns Cause Hierarchy

첫 원인의 들여쓰기가 상대 깊이의 기준이다. 들여쓰기가 상하 관계를 정하므로 단순 서식으로 보지 않는다.

```mermaid
ishikawa-beta
    Incorrect dashboard metric
    Source
        Duplicate records
        Missing records
    Transformation
        Join logic
            Wrong grain
            Non-unique key
        Aggregation
            Incorrect date boundary
            Nulls treated as zero
    Validation
        No reconciliation
        Threshold too broad
    Communication
        Metric definition changed
        Dashboard not refreshed
```

- 동급 원인은 같은 깊이에 둔다.
- 상위 원인을 구체화한다는 근거가 있을 때만 한 단계 아래에 둔다.
- 깊이는 중요도·발생 확률·증거 강도·시간 순서와 무관하다.
- 파서는 실제 공백 수로 계층을 읽는다. 깊이별 공백 수를 맞춘다. 탭 혼용과 자동 재들여쓰기를 피한다.
- 결과 행이 더 깊어도 첫 원인이 기준일 수 있다. 화면의 열만으로 상하 관계를 추론하지 않는다.
- 범주마다 같은 문구를 써도 노드는 공유되지 않는다. 실제 공통 원인이 여러 결과·범주와 연결되면 관계를 직접 보여주는 Flowchart나 표를 검토한다.

## Hypothesis Versus Evidence

Ishikawa는 **원인을 탐색하는 도구**다. 인과관계를 입증할 수 없다.

- 관찰 사실·확인된 기여 요인·미검증 가설의 확실성을 구분한다.
- 가설이 핵심이면 레이블·설명에 `hypothesis`, `suspected`, `observed` 등 근거 수준을 적는다.
- 상관관계·시간적 근접성·팀의 직감만으로 하위 가지를 확인된 인과관계처럼 그리지 않는다.
- 근본 원인이 미확정이면 제목·설명에 `root cause` 대신 `possible causes`, `investigation` 등을 쓴다.
- 원인 가지에 완화책·조치를 섞지 않는다. 해결책은 별도 조치 목록·Flowchart·후속 자료로 분리한다.

## One Effect Per Diagram

Fishbone 머리는 결과나 문제 하나를 나타낸다.

- 다른 증상·결과를 한 레이블에 묶어 공통 원인을 암시하지 않는다.
- 결과별 조사가 독립적이면 다이어그램을 나눈다.
- 한 선행 요인이 여러 결과에 미치는 영향이 핵심이면 관계별로 연결한 Flowchart나 표를 쓴다.

## Category Discipline

범주는 원인을 나누는 기준이다.

- 한 다이어그램의 최상위 범주는 가급적 같은 기준으로 나눈다.
- `People`, `Process`, `Technology` 등을 근거 없이 채우지 않는다.
- 범주명이 조직의 소관을 나타내도 원인의 책임 소재를 단정하지 않는다.
- 조사가 불완전할 수 있다. 빈 범주를 “원인이 없다”는 증거로 보지 않는다.

## Layout Versus Semantics

중심선과 가지의 상하 배치·길이는 렌더러가 정한다.

- 머리에 가깝거나 긴 가지를 더 강한 원인으로 보지 않는다.
- 상하 위치를 긍정·부정, 내·외부, 우선순위 축으로 쓰지 않는다.
- 선언 순서는 시간순·중요도순과 구분한다.
- 배치가 바뀌어도 계층·문구·의미는 유지한다.

## Viewport And Density

범주 수와 깊이가 늘면 가로 밀도가 급증한다.

- 레이블을 과도하게 줄이거나 다이어그램을 읽기 힘들게 축소하지 않는다.
- 너무 깊은 가지는 별도 조사 트리나 표로 분리한다.
- 원인 일부를 전체 근본 원인 분석처럼 제시하지 않는다.
- 세로 화면보다 원인 계층 보존을 우선한다. 필요하면 다이어그램을 나눈다.

## Renderer-Sensitive Review

문법과 **원인 모델의 정확성**을 따로 검증한다.

1. 첫 노드가 나타내는 단일 조사 대상
2. 최상위 범주별 분류 기준의 일관성과 원문·조사 근거
3. 들여쓰기와 의도한 원인 계층의 일치 여부
4. 탭·공백 혼용이나 서식 변경에 따른 깊이·상위 원인 변화
5. 관찰·확인된 요인·가설과 인과 입증의 구분
6. 깊이·가지 순서·위치와 중요도·확률·시간순의 구분
7. 원인 가지에 섞인 해결책·완화책
8. 공통 원인의 식별 정보와 여러 결과에 대한 관계 보존
9. 너무 넓거나 깊을 때 계층 보존을 위한 가지 분리·표 전환 검토

빈 곳을 채우려고 원인·범주를 만들지 않는다. 조사 근거와 분류부터 고치거나 관계를 직접 나타내는 표기로 바꾼다.

## Portable Fallback

Ishikawa 미지원 시 **결과·범주·원인 계층·근거 수준**을 중첩 목록이나 원인 표에 남긴다. 입증된 의존성·인과가 핵심이면 Flowchart 등 직접적인 표기를 쓴다.
