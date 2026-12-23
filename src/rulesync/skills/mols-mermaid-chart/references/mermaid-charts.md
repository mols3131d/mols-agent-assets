# Mermaid Chart Reference

Mermaid chart는 **수치가 있는 비교·추세·구성·이동량·계층 규모·profile·positioning** 표현에 쓴다.

## Selection

1. 독자의 수치 질문을 한 문장으로 정의한다.
2. 비교·추세·구성·흐름·계층·profile·positioning 중 핵심을 식별한다.
3. source, 단위, 기준 시점, 모집단, 순서, 누락값을 확인한다.
4. 가장 직접적인 type을 고르고 target renderer 지원을 확인한다.
5. 지원이 불확실하거나 chart가 설명보다 복잡하면 table이나 다른 chart 도구로 전환한다.

## Compatibility

실제 target renderer와 embedded Mermaid version을 기준으로 삼는다. Example의 minimum version은 feature gate일 뿐 dependency pin 권장이 아니다.

| Level | Types | Policy |
| --- | --- | --- |
| Core | `pie`, `xychart` | 우선 고려하되 target renderer를 확인한다 |
| Version-sensitive | `quadrantChart`, `sankey-beta`, `sankey` | 실제 render를 확인한다 |
| New / Beta | `radar-beta`, `treemap-beta` | fallback 없이 문서 이해를 맡기지 않는다 |

## Type Catalog

| Question | Type | Declaration | Avoid When |
| --- | --- | --- | --- |
| Category별 값을 비교하는가? | XY bar | `xychart` | category 과다, 매우 긴 label |
| 시간·순서별 변화를 보는가? | XY line | `xychart` | 순서 없는 category 비교 |
| 전체 구성을 보는가? | Pie | `pie` | 정확한 순위, 많은 slice, 시간 변화 |
| Source에서 target으로 얼마가 이동하는가? | Sankey | `sankey-beta` 또는 `sankey` | 값 부재, topology 중심 |
| 계층별 크기·구성은 어떤가? | Treemap | `treemap-beta` | 음수, 깊은 계층, 정확한 순위 |
| 같은 dimension의 profile을 비교하는가? | Radar | `radar-beta` | dimension 과다, scale 방향 불일치 |
| 두 축에서 항목 위치를 비교하는가? | Quadrant | `quadrantChart` | 축 정의나 좌표 근거 불명확 |

- Category가 많거나 정확한 비교가 중요하면 pie보다 bar를 우선한다.
- Ordered progression에는 line을 쓰고 순서 없는 category는 선으로 잇지 않는다.
- 이동량보다 연결 구조가 핵심이면 Sankey를 쓰지 않는다.
- Histogram, box plot, scatter, density plot, multi-axis, dense interactive chart에는 전문 도구를 쓴다.

## Data Integrity

- 값, sign, 단위, category 순서, 기준 시점, 결측 상태를 보존한다.
- Pie는 같은 모집단·기준 시점의 단일 전체를 구성해야 한다.
- Sankey의 source, target, value, 의도한 보존 관계를 확인한다.
- Radar dimension은 방향을 통일하고 비교 가능한 scale을 쓴다.
- Quadrant 좌표에는 근거 있는 normalized value만 쓴다.
- source에 없는 0, 평균, 목표값, category를 추가하지 않는다.
- trend나 correlation을 causation으로 해석하지 않는다.

## Type Integrity

### XY Bar

- 길이로 magnitude를 비교할 때 zero가 의미 있으면 zero baseline을 우선한다. Axis를 자르면 명시한다.
- category가 약 8개를 넘거나 label이 길어지면 grouping, split 또는 table을 검토한다. 숫자 자체는 hard limit가 아니다.
- focal category를 강조해도 나머지 값의 scale이나 order를 왜곡하지 않는다.

### XY Line

- ordered/time series만 선으로 잇는다.
- source의 gap, missing interval, 관측 중단을 0이나 임의 interpolation으로 메우지 않는다. 선택한 grammar로 gap을 정확히 표현할 수 없으면 annotation, companion table 또는 분리된 표현을 쓴다.
- series가 약 5개를 넘으면 핵심 비교를 좁히거나 chart 분할을 검토한다.

### Sankey

- Mermaid 10.3.0에서는 `sankey-beta`로 선언한다. `sankey`는 대상 renderer가 지원할 때만 쓴다.
- band thickness가 실제 quantity를 뜻할 때만 쓴다.
- source가 conserved flow를 뜻하면 intermediate node의 incoming/outgoing 합계를 대조한다. 실제 leak, creation, loss는 label이나 caveat로 밝힌다.
- 작은 flow는 **한쪽 endpoint와 stage를 공유하고 반대쪽 endpoints가 하나의 의미 있는 category로 묶일 때만** `Other`로 합친다. 양쪽 endpoint가 모두 다른 flow를 단일 synthetic path로 합치거나 direction·stage를 바꾸지 않는다.
- `Other` 사용 시 cutoff, 포함 범위, 합산 값을 밝히고 작은 flow를 몰래 삭제하지 않는다. Aggregation 후에도 source의 conservation과 topology 의미가 유지되는지 확인한다.
- stage 약 3개, node 약 8개, flow 약 12개를 넘으면 overview/detail 분리를 검토하되 수치에 맞춰 source structure를 훼손하지 않는다.

### Treemap

- 단일 whole decomposition을 표현하면 parts가 같은 단위·기준 시점으로 whole과 reconcile되는지 확인한다.
- 작은 part를 몰래 버리지 않는다. `Other` 사용 시 묶은 항목과 rounding 여부를 설명한다.
- visible cell이 약 4~8개를 크게 넘으면 label 식별성과 정확한 비교 가능성을 재검토한다. 정확한 rank가 핵심이면 다른 표현을 우선한다.

### Radar

- 모든 dimension에 비교 가능한 scale을 쓰고 방향을 통일한다. 높을수록 좋은 axis와 낮을수록 좋은 axis를 그대로 겹치지 않는다.
- qualitative judgment를 근거 없는 숫자로 바꾸지 않는다. 점수화하면 rubric과 normalization 근거를 갖춘다.
- dimension이나 curve가 각각 약 5개를 넘으면 polygon overlap과 label density를 확인하고 split이나 table을 검토한다.

### Quadrant

- 두 axis의 의미·방향·normalization 근거를 명시한다.
- 경계 근처 item의 quadrant 소속을 과대해석하지 않는다. 필요하면 raw coordinate나 uncertainty도 설명한다.
- item이 약 12개를 넘으면 cluster, split, table을 검토한다.

## Design

- title에 측정 대상·질문을, axis에 quantity·unit을 밝힌다.
- 다른 단위나 scale을 한 chart에 억지로 겹치지 않는다.
- y-axis를 잘라 차이를 강조하면 명시한다.
- 색상만으로 series나 상태를 구분하지 말고 label이나 legend를 함께 쓴다.
- category, series, hierarchy가 과밀하면 chart를 나누거나 table로 전환한다.
- chart마다 핵심 수치 질문 하나만 둔다.

Styling 필요 시 [Style Policy](style-policy.md)를 따른다.

## Output Modes

| Mode | Deliverable | Verification |
| --- | --- | --- |
| Inline Markdown | fenced `mermaid` block, 필요 시 source table | data·source review + compatibility 확인 |
| Source Artifact | `.mmd` file + source metadata | data·source review + 가능 시 renderer validation |
| Rendered Artifact | `.mmd` + PNG/SVG/PDF | actual render + visual·scale review |

## Examples

Type별 문법·패턴은 [Mermaid Chart Examples](examples/README.md)에서 필요한 문서만 읽는다. Example value는 문법 설명용이므로 실제 source로 취급하지 않는다.
