# Radar

같은 dimension에서 여러 대상 profile 비교 시 `radar-beta` 사용한다. dimension 많거나 scale 다르면 사용하지 않는다.

## Basic: Named Curves

`curve`에 stable ID 먼저 쓰고 display label은 bracket으로 분리한다.

```mermaid
radar-beta
    title "Pipeline profile"
    axis freshness, completeness, validity, observability
    curve current["Current"]{ 72, 84, 91, 58 }
    curve target["Target"]{ 90, 90, 95, 85 }
    min 0
    max 100
```

## Advanced: Comparable Baseline, Current And Target Profiles

Advanced example은 stable axis ID, 사람이 읽는 label, 세 개의 비교 curve와 명시적 scale을 함께 사용한다. baseline→current→target의 gap을 같은 dimension에서 읽을 수 있다.

```mermaid
radar-beta
    title "Reliability maturity profile"
    axis fresh["Freshness"], complete["Completeness"], valid["Validity"], recover["Recoverability"], observe["Observability"], govern["Governance"]
    curve baseline["Baseline"]{ fresh: 52, complete: 68, valid: 74, recover: 35, observe: 41, govern: 46 }
    curve current["Current"]{ fresh: 76, complete: 84, valid: 88, recover: 62, observe: 67, govern: 70 }
    curve target["Target"]{ fresh: 90, complete: 92, valid: 95, recover: 85, observe: 88, govern: 85 }
    showLegend true
    graticule polygon
    min 0
    max 100
    ticks 5
```

curve 간 값은 같은 scoring rubric과 기준 시점 사용해야 한다. dimension별 가중치 다르면 radar에 숨기지 말고 별도 설명한다.

## Improvement: Keep Dimensions Comparable

- 모든 dimension은 같은 방향과 scale 사용한다.
- curve마다 axis 수와 value 수 일치해야 한다.
- 단위나 중요도 다르면 한 profile로 합치지 않는다.
