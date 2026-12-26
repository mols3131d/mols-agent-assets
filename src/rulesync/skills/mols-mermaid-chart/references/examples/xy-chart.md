# XY Chart

category 비교나 ordered trend 핵심이면 안정화된 `xychart` 사용한다. `xychart-beta`는 구버전 호환 alias로 남을 수 있으나 새 예제는 `xychart` 우선한다.

## Basic: Bar Chart

```mermaid
xychart
    title "Quarterly throughput"
    x-axis [Q1, Q2, Q3, Q4]
    y-axis "Records" 0 --> 100
    bar "Actual" [42, 58, 71, 64]
```

## Basic: Line Chart

```mermaid
xychart
    title "Weekly error rate (%)"
    x-axis [W1, W2, W3, W4, W5]
    y-axis "Percent" 0 --> 10
    line "Error rate" [8, 7, 5, 4, 3]
```

## Advanced: Multi-Series Trend With A Target

단위와 시간축 같은 series만 결합한다. actual, previous period, target 함께 보여주면 추세와 gap 한눈에 읽힌다.

```mermaid
xychart
    title "Weekly validation coverage (%)"
    x-axis [W1, W2, W3, W4, W5, W6]
    y-axis "Percent" 0 --> 100
    line "Current" [62, 68, 73, 79, 84, 88]
    line "Previous" [55, 61, 65, 69, 72, 75]
    line "Target" [80, 80, 80, 85, 85, 90]
```

이 예제의 선은 전 구간에서 위부터 `Target`, `Current`, `Previous` 순이다.

계열명을 지정해도 대상 버전과 `showLegend` 설정에 따라 범례가 보이지 않을 수 있다. 실제 출력에서 색상 없이도 각 선을 식별할 수 있는지 확인한다. 구분하기 어려우면 축이나 다른 선과 겹치지 않는 지점에 이름을 표시하거나 차트를 분리한다.

## Advanced: Data Labels And Horizontal Orientation

가로 막대 길이로 심각도별 규모를 비교하고 막대 끝 레이블로 정확한 건수를 확인할 수 있다.

```mermaid
---
config:
  xyChart:
    showDataLabel: true
    showDataLabelOutsideBar: true
---
xychart horizontal
    title "Open incidents by severity"
    x-axis [Critical, High, Medium, Low]
    y-axis "Count" 0 --> 30
    bar "Incidents" [4, 11, 18, 27]
```

## Intermediate: Per-Point Labels On A Line

> Per-point line labels require Mermaid v11.16.0+.

```mermaid
xychart
    title "Release latency"
    x-axis [Jan, Feb, Mar, Apr]
    y-axis "Minutes" 0 --> 60
    line "p95" [52 "Baseline", 44, 31, 24 "Target reached"]
```

## Improvement: Keep The Scale Honest

- y-axis 단위와 범위 명시한다.
- 단위 다른 metric 한 axis에 섞지 않는다.
- category 수와 각 series의 value 수 일치해야 한다.
