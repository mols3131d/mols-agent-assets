---
name: mols-mermaid-chart
description: >-
  Create or edit Mermaid charts for numeric comparisons, trends, proportions,
  and flows. Use for bar, line, XY, pie, Sankey, treemap, radar, and quadrant
  charts, including weighted hierarchies, same-scale profiles, and normalized
  positions without dependencies. Preserve values, units, order, population,
  and time basis. Route Wardley maps, procedures, handoffs, states, architecture,
  schema, unweighted hierarchy, and event order to mols-mermaid-diagram.
  Excludes whole-dashboard design.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Mermaid Chart

## Purpose

Mermaid로 **수치 구조를 빠르고 쉽게 읽는 chart-as-code** 생성·개선한다.

Category 비교, 시간 추세, 구성비, 양적 이동, 계층 규모, multidimensional profile, two-axis positioning에 사용한다. Histogram, box plot, scatter 등 Mermaid 직접 미지원 chart는 table이나 전문 chart 도구로 보낸다.

## References

- chart 생성·type·구조 변경 시 [Mermaid Chart Reference](references/mermaid-charts.md) 읽는다.
- theme, palette, 강조, 기존 chart의 visual language 다룰 때만 [Style Policy](references/style-policy.md) 읽는다.
- 문법 필요 시 [Examples](references/examples/README.md)에서 선택한 type 문서만 읽는다.
- 값만 편집할 때도 [데이터·소스 검토](references/mermaid-chart-verification.md#level-1-data-and-source-review)를 수행한다.
- render, export, syntax error, compatibility 확인 필요 시 [Verification](references/mermaid-chart-verification.md) 읽는다.

## Workflow

1. 차트마다 독자가 답할 핵심 수치 질문 하나를 한 문장으로 정의한다.
2. source, 단위, 기준 시점, 모집단, 순서, 누락값 확인한다.
3. 질문에 가장 직접적인 chart type과 target renderer 지원 여부 확인한다.
4. 값·sign·scale·order 보존하고 축, label, series 최소화해 설계한다.
5. 정확한 값이 중요하거나 사용자가 원자료 표를 요청하면 표를 함께 제공한다. 그 외에는 차트와 같은 정보를 표로 반복하지 않는다.
6. inline Markdown, `.mmd`, rendered artifact 중 필요한 output만 만든다.
7. 필요한 만큼 검증하고 data caveat와 renderer 제약 보고한다.

## Editing Rules

- 기존 chart는 요청 범위만 수정하고 theme, series order, label convention, visual language 불필요하게 바꾸지 않는다.
- 원문에 없는 값·순위·추세·상관관계 만들지 않는다.
- 복잡도 style로 덮지 말고 chart 분리하거나 더 단순한 표현으로 전환한다.
