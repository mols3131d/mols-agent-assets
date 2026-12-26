# Mermaid Chart Reference

## Selection

1. 질문의 핵심을 찾는다(비교·추세·구성·흐름·계층·profile·위치).
2. 지원이 불확실하거나 설명보다 복잡하면 표나 다른 차트 도구를 쓴다.

## Compatibility

대상 renderer와 내장 Mermaid 버전이 기준이다. 예제의 최소 버전은 기능 지원 기준이지 권장 고정 버전이 아니다.

| Level | Types | Policy |
| --- | --- | --- |
| Core | `pie`, `xychart` | 우선 검토 후 대상 renderer 확인 |
| Version-sensitive | `quadrantChart`, `sankey-beta`, `sankey` | 실제 render 확인 |
| New / Beta | `radar-beta`, `treemap-beta` | 차트 없이도 이해할 대안 제공 |

## Type Catalog

| Question | Type | Declaration | Avoid When |
| --- | --- | --- | --- |
| 범주별 값 비교 | XY bar | `xychart` | 범주 과다, 매우 긴 label |
| 시간·순서별 변화 | XY line | `xychart` | 순서 없는 범주 |
| 전체 구성 | Pie | `pie` | 정확한 순위, 많은 slice, 시간 변화 |
| source→target 이동량 | Sankey | `sankey-beta` 또는 `sankey` | 값 부재, topology 중심 |
| 계층별 크기·구성 | Treemap | `treemap-beta` | 음수, 깊은 계층, 정확한 순위 |
| 같은 차원의 profile 비교 | Radar | `radar-beta` | 차원 과다, 척도 방향 불일치 |
| 두 축의 항목별 위치 | Quadrant | `quadrantChart` | 축 정의나 좌표 근거 불명확 |

- 다수 범주나 정밀 비교에는 pie보다 bar를 우선한다.
- 순서가 있는 변화에는 line을 쓴다. 순서 없는 범주는 잇지 않는다.
- 이동량보다 연결 구조가 핵심이면 Sankey를 쓰지 않는다.
- Histogram, box plot, scatter, density plot, multi-axis, dense interactive chart에는 전문 도구를 쓴다.

## Data Integrity

- 값, 부호, 단위, 범주 순서, 기준 시점, 결측을 보존한다.
- Pie는 모집단과 기준 시점이 같은 하나의 전체를 나타내야 한다.
- Sankey의 source, target, value와 의도한 보존 관계를 확인한다.
- Radar는 방향을 통일하고 비교 가능한 scale을 쓴다.
- Quadrant에는 근거 있는 정규화 좌표만 쓴다.
- 원자료에 없는 0, 평균, 목표값, 범주를 추가하지 않는다.
- 추세나 상관을 인과로 해석하지 않는다.

## Type Integrity

### XY Bar

- 길이로 크기를 비교할 때 영점이 의미 있으면 zero baseline을 우선한다. 축을 자르면 밝힌다.
- 범주가 약 8개를 넘거나 label이 길면 그룹화·분할·표를 검토한다. 개수 상한은 아니다.
- 강조해도 다른 범주의 척도와 순서는 유지한다.

### XY Line

- 순서가 있는 데이터나 시계열만 잇는다.
- 공백·누락·관측 중단을 0이나 임의 보간으로 채우지 않는다. 문법상 공백을 정확히 표시할 수 없으면 주석, 표 또는 분리된 표현을 쓴다.
- 계열이 약 5개를 넘으면 비교 범위를 좁히거나 분할을 검토한다.

### Sankey

- Mermaid 10.3.0에서는 `sankey-beta`로 선언한다. `sankey`는 대상 renderer가 지원할 때만 쓴다.
- 띠 두께가 실제 양을 나타낼 때만 쓴다.
- 보존 조건이 있으면 중간 노드의 유입·유출 합계를 대조한다. 실제 누출·생성·손실은 label이나 주석에 밝힌다.
- 작은 흐름은 **한쪽 끝점과 단계가 같고 반대쪽이 의미 있는 한 범주일 때만** `Other`로 묶는다. 양 끝점이 모두 다르면 합치지 않는다. 방향·단계는 유지한다.
- `Other`는 cutoff, 포함 범위, 합계를 밝힌다. 작은 흐름도 임의로 빼지 않는다. 집계 후 원자료의 보존 관계와 topology를 대조한다.
- 단계 약 3개, 노드 약 8개, 흐름 약 12개 초과 시 개요·상세 분리를 검토한다. 수치에 맞춰 구조를 훼손하지 않는다.

### Treemap

- 단일 전체라면 같은 단위·기준 시점에서 부분 합계와 전체를 대조한다.
- 작은 항목도 임의로 빼지 않는다. `Other`는 묶은 항목과 반올림 여부를 밝힌다.
- 표시 셀이 약 4~8개를 크게 넘으면 label 식별과 정밀 비교 가능성을 재검토한다. 정확한 순위에는 다른 표현을 우선한다.

### Radar

- 차원별 척도는 서로 비교 가능해야 한다. 높을수록 좋은 축과 낮을수록 좋은 축은 방향을 맞춘다.
- 정성 판단은 rubric과 정규화 근거가 있어야 점수화한다.
- 차원이나 곡선이 각각 약 5개를 넘으면 polygon 겹침과 label 밀도를 본다. 분할이나 표를 검토한다.

### Quadrant

- 두 축의 의미·방향·정규화 근거를 밝힌다.
- 경계 부근의 분류는 과대 해석하지 않는다. 필요하면 원좌표나 불확실성도 밝힌다.
- 항목 약 12개 초과 시 군집화·분할·표를 검토한다.

## Design

- 제목에는 측정 대상과 질문을, 축에는 측정량과 단위를 쓴다.
- 단위나 척도가 다르면 억지로 겹치지 않는다.
- y축을 잘라 차이를 강조하면 밝힌다.
- 계열이나 상태는 색상 외에 label이나 범례로도 구분한다.
- 범주·계열·계층이 과밀하면 나누거나 표로 바꾼다.

스타일이 필요하면 [Style Policy](style-policy.md)를 따른다.

## Output Modes

| Mode | Deliverable | Verification |
| --- | --- | --- |
| Inline Markdown | fenced `mermaid` block, 필요 시 원자료 표 | data·source review + 호환성 확인 |
| Source Artifact | `.mmd` + source metadata | data·source review + 가능 시 renderer 검증 |
| Rendered Artifact | `.mmd` + PNG/SVG/PDF | actual render + visual·scale review |

## Examples

[Mermaid Chart Examples](examples/README.md)에서 필요한 유형의 문법·패턴만 읽는다. 예제 값은 문법 설명에만 쓴다.
