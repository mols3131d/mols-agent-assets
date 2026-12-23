# Mermaid Chart Examples

Mermaid 공식 Diagram Syntax의 **수치 chart 유형 6개 모두 포함**. 각 문서에 기본 예제와 심화 문법 또는 데이터 무결성 지침 제공.

| 유형 | 예제 | 선언 | 심화 범위 |
| --- | --- | --- | --- |
| XY Chart | [XY Chart](xy-chart.md) | `xychart` | bar, line, 이름 있는 series, data label |
| Pie Chart | [Pie Chart](pie-chart.md) | `pie` | showData, donut, 범례 위치, highlight |
| Quadrant Chart | [Quadrant Chart](quadrant-chart.md) | `quadrantChart` | 정규화된 2축 위치 지정 |
| Sankey | [Sankey](sankey.md) | `sankey-beta` 또는 `sankey` | 다단계 흐름, CSV label, layout 설정 |
| Radar | [Radar](radar.md) | `radar-beta` | 비교 가능한 다차원 profile |
| Treemap | [Treemap](treemap.md) | `treemap-beta` | 계층 구조와 값 formatting |

선택한 유형 문서만 읽고 전체 예제 catalog를 한 번에 context에 넣지 말 것.

## Difficulty Levels

- **Basic**은 최소 요소로 선언과 핵심 문법 제시.
- **Intermediate**는 option, label 또는 presentation 기능 하나 추가.
- **Advanced**는 실제 문제 해결 위해 boundary, branching, multiple series/actors, metadata, annotation, feedback 또는 data-integrity constraint 중 최소 두 가지 결합.
- Advanced는 줄 수만 늘리지 말고 어떤 판단을 개선하는지 설명할 것.

## Example Coverage

- 각 유형에 최소 Basic과 Advanced 예제 포함.
- 예제 값은 문법 설명용. 실제 사용 시 source, unit, population, timestamp 확인할 것.
- `-beta` 유형은 renderer support 확인하고 table 또는 portable chart fallback 둘 것.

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
