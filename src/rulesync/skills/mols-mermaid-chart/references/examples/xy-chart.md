# XY Chart

범주 비교나 순서별 추세에는 안정화된 `xychart`를 쓴다. `xychart-beta`는 구버전용 별칭으로 남을 수 있다. 새 예제는 `xychart`를 우선한다.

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

단위와 시간축이 같은 계열만 합친다. 현재·이전 실적과 목표를 함께 보면 추세와 차이가 드러난다.

```mermaid
xychart
    title "Weekly validation coverage (%)"
    x-axis [W1, W2, W3, W4, W5, W6]
    y-axis "Percent" 0 --> 100
    line "Current" [62, 68, 73, 79, 84, 88]
    line "Previous" [55, 61, 65, 69, 72, 75]
    line "Target" [80, 80, 80, 85, 85, 90]
```

전 구간에서 위부터 `Target`, `Current`, `Previous` 순이다.

계열명이 있어도 버전과 `showLegend` 설정에 따라 범례가 안 보일 수 있다. 실제 출력에서 색상 없이도 선을 구별할 수 있는지 확인한다. 어렵다면 축·다른 선과 겹치지 않는 곳에 이름을 쓰거나 차트를 나눈다.

## Advanced: Data Labels And Horizontal Orientation

가로 막대 길이는 심각도별 규모를, 끝 레이블은 정확한 건수를 보여준다.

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

- y축 단위와 범위를 밝힌다.
- 한 축에 다른 단위를 섞지 않는다.
- 범주 수와 계열별 값 수를 맞춘다.
