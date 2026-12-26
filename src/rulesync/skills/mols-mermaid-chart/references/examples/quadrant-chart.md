# Quadrant Chart

두 축의 위치와 우선순위가 핵심이면 `quadrantChart`를 쓴다. 축 의미와 좌표 기준이 불명확하면 쓰지 않는다.

```mermaid
quadrantChart
    title Remediation priorities
    x-axis Low effort --> High effort
    y-axis Low impact --> High impact
    quadrant-1 Strategic
    quadrant-2 Quick wins
    quadrant-3 Defer
    quadrant-4 Reconsider
    "Add freshness check": [0.25, 0.80]
    "Rewrite ingestion": [0.82, 0.72]
    "Tune report wording": [0.18, 0.28]
    "Add unused dashboard": [0.75, 0.20]
```

## Advanced: Decision Portfolio Across All Quadrants

항목만 늘리지 말고 사분면별 행동을 정한다. 좌표는 impact와 effort 점수를 0~1로 정규화한 값이다. 상태나 담당자는 좌표에서 제외한다.

```mermaid
quadrantChart
    title Reliability investment portfolio
    x-axis Low effort --> High effort
    y-axis Low impact --> High impact
    quadrant-1 Fund and sequence
    quadrant-2 Execute now
    quadrant-3 Park or remove
    quadrant-4 Challenge the scope
    "Contract checks": [0.18, 0.88]
    "Freshness alerts": [0.28, 0.76]
    "Automated reconciliation": [0.46, 0.82]
    "Storage rewrite": [0.88, 0.84]
    "Lineage redesign": [0.74, 0.62]
    "Dashboard polish": [0.24, 0.26]
    "Unused export": [0.14, 0.12]
    "Custom rule engine": [0.82, 0.24]
```

네 사분면에 항목을 배치한다. 좌표는 정규화한 점수, label은 행동을 나타낸다. 실행 순서와 담당자는 별도 표로 관리한다.

## Improvement: Separate Priority From Status

effort와 impact처럼 비교 가능한 두 축만 쓴다. 진행 상태·담당자·기한은 별도 표나 표식으로 구분한다.

## Intermediate: Explicit Coordinate Scale

좌표는 0~1로 정규화한다. 원점수를 변환했다면 계산식을 남긴다.

```mermaid
quadrantChart
    title Data quality investments
    x-axis Low confidence --> High confidence
    y-axis Low impact --> High impact
    quadrant-1 Scale now
    quadrant-2 Investigate
    quadrant-3 Defer
    quadrant-4 Maintain
    "Contract tests": [0.88, 0.82]
    "Anomaly model": [0.42, 0.76]
    "Dashboard polish": [0.71, 0.24]
    "Unused export": [0.18, 0.15]
```
