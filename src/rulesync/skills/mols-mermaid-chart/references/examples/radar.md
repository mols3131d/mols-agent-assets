# Radar

같은 차원의 profile 비교에는 `radar-beta`를 쓴다. 차원이 많거나 척도가 다르면 쓰지 않는다.

## Basic: Named Curves

`curve`는 고정 ID 뒤에 표시명을 대괄호로 감싼다.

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

고정 축 ID, 읽기 쉬운 label, 세 곡선과 명시적 척도로 차원별 baseline→current→target 차이를 보인다.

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

곡선 간 채점 기준과 기준 시점을 통일한다. 차원별 가중치 차이는 따로 밝힌다.

## Improvement: Keep Dimensions Comparable

- 차원별 방향과 척도를 통일한다.
- 곡선마다 축 수와 값 수를 맞춘다.
- 단위나 중요도가 다르면 한 profile로 합치지 않는다.
