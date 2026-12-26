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

수치 구조를 한눈에 읽는 Mermaid chart-as-code를 작성·개선한다.

범주 비교·시간 추세·구성비·이동량·계층 규모·다차원 profile·두 축의 위치에 쓴다. 미지원 유형(Histogram, box plot, scatter 등)은 표나 전문 도구로 대체한다.

## References

- 생성 또는 유형·구조 변경 → [Mermaid Chart Reference](references/mermaid-charts.md)
- theme, palette, 강조, 기존 visual language에만 → [Style Policy](references/style-policy.md)
- 문법 확인 → [Examples](references/examples/README.md)에서 해당 유형만
- 값만 바꿔도 [데이터·소스 검토](references/mermaid-chart-verification.md#level-1-data-and-source-review) 필수
- render, export, syntax error, 호환성 확인 → [Verification](references/mermaid-chart-verification.md)

## Workflow

1. 차트마다 독자의 핵심 수치 질문 하나를 한 문장으로 쓴다.
2. 출처, 단위, 기준 시점, 모집단, 순서, 결측을 확인한다.
3. 질문에 가장 맞는 유형과 대상 renderer 지원을 확인한다.
4. 값·부호·척도·순서를 지키며 축·label·계열을 최소화한다.
5. 정확한 값이 중요하거나 사용자가 원자료 표를 요청하면 표를 병기한다. 그 외엔 표로 반복하지 않는다.
6. Inline Markdown, `.mmd`, rendered artifact 중 필요한 것만 만든다.
7. 필요한 검증 후 데이터 유의점과 renderer 제약을 보고한다.

## Editing Rules

- 요청 범위만 고친다. theme, series order, label 규칙, visual language는 필요할 때만 바꾼다.
- 원문에 없는 값·순위·추세·상관관계를 만들지 않는다.
- 복잡하면 style로 덮지 말고 분할하거나 단순화한다.
