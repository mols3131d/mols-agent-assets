# Mermaid Chart Style Policy

수치 구조를 빠르고 정확히 읽도록 유형·척도·순서·label·범례를 색상보다 먼저 설계한다.

## Priority

```text
question → chart type → scale → order → label → legend → annotation → color
```

앞 단계 오류는 style로 덮지 않고 구조를 고친다.

## Editing Existing Work

적용 우선순위

```text
explicit user instruction → local source convention → document convention → project convention → this policy
```

- 요청에 필요한 부분만 수정한다.
- 기존 theme, layout, 계열 순서, label 규칙, visual language는 필요할 때만 바꾼다.
- 정책만을 위한 전면 스타일 변경이나 정규화는 하지 않는다.
- 판단이 어려우면 기존 표현을 유지한다.

## Theme And Palette

- 사용자 요청 없이는 `theme`, `themeVariables`, `plotColorPalette`, `cScale*`를 지정하지 않는다.
- 현재 theme과 Mermaid 자동 palette를 우선한다.
- custom theme에는 `base`와 구체적인 `themeVariables`가 필요하다고 본다.
- light/dark와 대상 renderer에서 검증한 palette만 이식용 문서에 쓴다.
- `positive`, `negative`, `warning` 등을 Mermaid 내장 semantic color로 간주하지 않는다.

## Semantic Intent

Intent는 스킬 지침이며 Mermaid token이 아니다.

| Intent | Meaning | Default expression |
| --- | --- | --- |
| `primary` | 핵심 계열·범주 | 첫 계열, 명확한 이름, 필요 시 별도 차트 |
| `comparison` | 비교 계열 | stable order + legend |
| `target` | 목표·threshold | 이름 있는 선 또는 label |
| `baseline` | 기준 | 계열명 + 설명 |
| `positive` / `negative` | 개선·악화 | 부호, 축, label |
| `warning` | 주의 영역 | label, title, 표 |
| `muted` | 보조 계열 | 후순위 또는 별도 차트 |

색상 없이도 의도가 드러나야 한다.

## Quantitative Styling

- 범주 비교는 bar, 순차 변화는 line, 전체 구성은 pie를 우선한다.
- 한 축에 다른 단위를 섞지 않는다. 측정량과 단위를 명시한다.
- 영점이 의미 있으면 가급적 zero baseline을 유지한다.
- y축을 잘라 차이를 강조하면 본문에 밝힌다.
- 계열·범주 순서는 원자료나 분석 목적에 맞춰 유지한다.
- target, baseline, actual은 이름으로 구분한다.
- 제목에 측정 대상과 비교 질문을 담는다.
- 정밀한 값이 핵심이면 label이나 원자료 표를 쓴다. 모든 점에 불필요하게 반복하지 않는다.

## Automatic Palette First

```mermaid
xychart
    title "Monthly throughput"
    x-axis [Jan, Feb, Mar, Apr]
    y-axis "Rows processed (M)" 0 --> 12
    bar "Actual" [7, 8, 9, 11]
    line "Target" [8, 8, 10, 10]
```

예제는 색상 지정 없이 mark, 계열명, 범례, 순서, 축으로 구분한다. 어렵다면 palette보다 label·mark 변경이나 차트 분리를 먼저 본다.

## Color Escalation

다음 중 하나일 때만 색상 지정을 검토한다.

1. 사용자의 브랜드 palette나 특정 색상 요청
2. 같은 mark의 계열을 달리 구분하기 어려움
3. 기존 문서의 검증된 semantic palette 유지 필요
4. 대상 renderer에서 대비와 mapping 직접 확인 가능

색상을 써도 label, 부호, 범례, 계열 순서를 지킨다. 적색·녹색만으로 상태를 구분하지 않는다. 높은 채도로 작은 차이를 과장하지 않는다.

## Type Guidance

| Type | Priority | Avoid |
| --- | --- | --- |
| XY Bar | category order, zero baseline, unit | 범주별 임의 색상 |
| XY Line | time order, named series, 필요한 point label | 순서 없는 범주 연결 |
| Pie | 적은 slice, 의미 있는 전체 | 많은 slice, 정확한 순위 |
| Quadrant | axis meaning, 근거 있는 정규화 좌표 | 색상으로 임의 군집 암시 |
| Sankey | node name, stage order, quantity 보존 | link 색상을 인과로 해석 |
| Radar | 같은 scale 방향, 적은 차원 | curve 색상만으로 식별 |
| Treemap | 얕은 계층, size label | 깊이별 장식용 palette |

## Review

- 현재 theme·자동 palette의 불필요한 변경 여부
- 색상 없이 계열·범주 식별 가능 여부
- 질문에 맞는 유형·축·척도·순서·단위
- custom style의 크기·순서 왜곡 여부
- 표가 더 간단하고 정확한지 여부
