# Mermaid Chart Examples

선택한 차트 유형의 문서에서 문법과 데이터 무결성 기준을 확인한다.

| 유형 | 예제 | 선언 | 심화 범위 |
| --- | --- | --- | --- |
| XY Chart | [XY Chart](xy-chart.md) | `xychart` | bar, line, 이름 있는 series, data label |
| Pie Chart | [Pie Chart](pie-chart.md) | `pie` | showData, donut, 범례 위치, highlight |
| Quadrant Chart | [Quadrant Chart](quadrant-chart.md) | `quadrantChart` | 정규화된 2축 위치 지정 |
| Sankey | [Sankey](sankey.md) | `sankey-beta` 또는 `sankey` | 다단계 흐름, CSV label, layout 설정 |
| Radar | [Radar](radar.md) | `radar-beta` | 비교 가능한 다차원 profile |
| Treemap | [Treemap](treemap.md) | `treemap-beta` | 계층 구조와 값 formatting |

## Difficulty Levels

- `Basic`은 최소 요소로 선언과 핵심 문법을 보여준다.
- `Intermediate`는 옵션, 레이블 또는 표현 기능 하나를 추가한 예제다.
- `Advanced`는 여러 요소를 함께 적용하는 방법을 보여준다.

## Using Examples

- 예제 값은 문법 설명용이다. 실제 값의 출처, 단위, 모집단과 기준 시점을 확인한다.
- `-beta` 유형은 대상 렌더러의 지원 여부를 확인하고 표나 호환되는 차트를 대안으로 준비한다.

## Version Support

| 기능 | 최소 버전 | 예제 |
| --- | ---: | --- |
| `sankey-beta` | 10.3.0 | [Sankey](sankey.md) |
| Radar | 11.6.0 | [Radar](radar.md) |
| XY data label outside bar | 11.14.0 | [XY Chart](xy-chart.md) |
| Sankey label and spacing config | 11.15.0 | [Sankey](sankey.md) |
| XY per-point line label | 11.16.0 | [XY Chart](xy-chart.md) |
| Pie donut, legend position and highlight | 11.16.0 | [Pie](pie-chart.md) |

최소 버전은 feature gate일 뿐 권장 pin 아님. 실제 사용 시 대상 환경이 지원하는 최신 patched release 우선할 것.
