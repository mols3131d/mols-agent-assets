# Pie Chart

소수 category의 전체 구성 표시엔 `pie` 사용한다. 정확한 순위나 다수 category엔 bar chart 우선한다.

```mermaid
pie title Incident outcomes
    "Resolved" : 62
    "Monitoring" : 23
    "Escalated" : 15
```

## Intermediate: Show Exact Values

slice 비율 외 각 category 값도 필요하면 `showData` 사용한다. category 많으면 작은 slice 억지로 추가하지 말고 `Other`로 묶거나 bar chart로 전환한다.

```mermaid
pie showData title Incident outcomes
    "Resolved" : 62
    "Monitoring" : 23
    "Escalated" : 15
```

## Improvement: Define The Whole

모든 slice의 모집단과 기준 시점 통일한다. 비율 합이 전체와 다르거나 category 중복되면 pie 대신 table 또는 bar chart 사용한다.

## Advanced: Donut, Legend Position And Highlight

Mermaid 11.16.0 이상에선 pie config로 donut hole, legend 위치, 특정 slice 강조 지정 가능하다. active theme 유지한다.

```mermaid
---
config:
  pie:
    donutHole: 0.35
    legendPosition: bottom
    highlightSlice: "Rolled back"
---
pie showData title Deployment outcomes
    "Successful" : 84
    "Rolled back" : 9
    "Cancelled" : 7
```

분석 질문과 연결될 때만 강조 사용한다. slice 많거나 정확한 순위가 핵심이면 bar chart로 전환한다.
