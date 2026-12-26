# Mermaid Chart Examples

선택한 유형의 문법과 데이터 무결성 기준을 확인한다.

| 유형 | 예제 | 선언 | 심화 범위 |
| --- | --- | --- | --- |
| XY Chart | [XY Chart](xy-chart.md) | `xychart` | bar, line, 계열명, data label |
| Pie Chart | [Pie Chart](pie-chart.md) | `pie` | showData, donut, 범례 위치, 강조 |
| Quadrant Chart | [Quadrant Chart](quadrant-chart.md) | `quadrantChart` | 정규화된 2축 위치 지정 |
| Sankey | [Sankey](sankey.md) | `sankey-beta` 또는 `sankey` | 다단계 흐름, CSV label, layout 설정 |
| Radar | [Radar](radar.md) | `radar-beta` | 비교 가능한 다차원 profile |
| Treemap | [Treemap](treemap.md) | `treemap-beta` | 계층과 값 formatting |

## Difficulty Levels

- `Basic` — 최소 선언과 핵심 문법
- `Intermediate` — 옵션, 레이블 또는 표현 기능 하나 추가
- `Advanced` — 여러 요소 결합

## Using Examples

- 예제 값은 문법 설명용이다. 실제 값의 출처·단위·모집단·기준 시점을 확인한다.
- `-beta`는 대상 renderer의 지원을 확인한다. 대안으로 표나 호환 차트를 준비한다.

## Version Support

| 기능 | 최소 버전 | 예제 |
| --- | ---: | --- |
| `sankey-beta` | 10.3.0 | [Sankey](sankey.md) |
| Radar | 11.6.0 | [Radar](radar.md) |
| XY data label outside bar | 11.14.0 | [XY Chart](xy-chart.md) |
| Sankey label and spacing config | 11.15.0 | [Sankey](sankey.md) |
| XY per-point line label | 11.16.0 | [XY Chart](xy-chart.md) |
| Pie donut, legend position and highlight | 11.16.0 | [Pie](pie-chart.md) |

최소 버전은 기능 지원 기준이며 권장 고정 버전은 아니다. 대상이 지원하는 최신 패치 버전을 우선한다.
