# Pie Chart

소수 범주의 구성비는 `pie`로 나타낸다. 정확한 순위나 다수 범주에는 bar를 우선한다.

```mermaid
pie title Incident outcomes
    "Resolved" : 62
    "Monitoring" : 23
    "Escalated" : 15
```

## Intermediate: Show Exact Values

비율과 실제 값이 모두 필요하면 `showData`를 쓴다. 범주가 많으면 작은 slice를 `Other`로 묶거나 bar로 바꾼다.

```mermaid
pie showData title Incident outcomes
    "Resolved" : 62
    "Monitoring" : 23
    "Escalated" : 15
```

## Improvement: Define The Whole

모집단·기준 시점을 통일한다. 구성비 합이 전체와 다르거나 범주가 겹치면 표나 bar를 쓴다.

## Advanced: Donut, Legend Position And Highlight

Mermaid 11.16.0 이상은 pie 설정으로 donut hole, 범례 위치, slice 강조를 지원한다. 현재 theme을 유지한다.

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

질문에 관련된 slice만 강조한다. slice가 많거나 정확한 순위가 핵심이면 bar로 바꾼다.
