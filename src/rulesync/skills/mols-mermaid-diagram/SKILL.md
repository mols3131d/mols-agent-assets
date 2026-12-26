---
name: mols-mermaid-diagram
description: >-
  Create or edit Mermaid diagrams for structure, relationships, processes, or
  event order. Use for branching, handoffs, messages, lifecycles, dependencies,
  Wardley maps (including coordinate edits), boundaries, models, requirements,
  cardinality, unweighted hierarchies, and named non-quantitative diagram types.
  Route numeric magnitudes, trends, proportions, quantified flows, weighted
  hierarchies, profiles, and normalized positions without dependencies to
  mols-mermaid-chart. Excludes whole-dashboard design.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Mermaid Diagram

## Purpose

Mermaid로 **관계·절차·책임·상태·시간·구조를 빠르고 쉽게 읽는 diagram-as-code**를 생성·개선한다.

## References

현재 Mermaid syntax, type·feature 지원 여부, version semantics는 **실제 target renderer와 Mermaid 공식 문서**를 따른다. 이 Skill의 reference와 example은 type 선택, 의미 보존, portability, local design pattern을 보조하며 최신 Mermaid 문법 catalog의 정본은 아니다.

- diagram 생성 또는 type·구조 변경 시 [Mermaid Diagram Reference](references/mermaid-diagrams.md)를 읽는다.
- theme, 강조, 기존 diagram의 visual language를 다룰 때만 [Style Policy](references/style-policy.md)를 읽는다.
- 문법을 확인하거나 Wardley 좌표·C4Dynamic 배치처럼 표기에 따라 의미가 달라지는 부분을 편집할 때는 [Examples](references/examples/README.md)에서 해당 유형 문서만 읽는다.
- render, export, syntax error, compatibility, renderer trust boundary 확인 시 [Verification](references/mermaid-verification.md)을 읽는다.

## Workflow

1. 다이어그램마다 독자가 답할 핵심 질문 하나를 한 문장으로 정의한다.
2. 중심 구조에 가장 직접적인 type을 고르고, portability나 최신 기능이 중요하면 target renderer 지원을 확인한다.
3. source가 뒷받침하는 핵심 entity, participant, state, boundary, relationship만 먼저 작성한다.
4. diagram 생성·구조 재설계 시 width:height 약 3:4인 portrait reading viewport를 기본으로 한다. Vertical scroll을 허용하고, peer group은 긴 수평 연결보다 세로 배치를 우선하되 내부 flow direction은 정보 구조에 맞게 유지한다.
5. 복잡하면 overview와 detail로 분리한다.
6. inline Markdown, `.mmd`, rendered artifact 중 필요한 output만 만든다.
7. 필요한 만큼 검증하고 renderer 제약, fallback, 미검증 부분을 보고한다.

## Semantic Fidelity

- source에 없는 relationship, direction, order, ownership, cardinality, state, dependency, causal claim을 사실처럼 추가하지 않는다.
- readability를 위해 layout과 grouping을 조정해도 새 domain fact를 암시하지 않는다.
- 요청상 추론이 필요하면 label이나 주변 설명에 assumption·inference를 명시해 diagram의 source fact와 구분한다.
- 모호함을 보기 좋은 edge나 state로 메우지 않는다. 생략, 중립적 표현, 불확실성 명시를 우선한다.

## Editing Rules

- 기존 diagram은 요청 범위만 수정하고 direction, grouping, naming, theme, visual language를 불필요하게 바꾸지 않는다.
- 정보 구조에 맞는 type을 쓰고 익숙하다고 모든 내용을 flowchart로 만들지 않는다.
- node, edge, boundary는 독립적 semantic information을 가져야 한다. 반복 unit의 **identity, responsibility, ownership, state, provenance, boundary와 relationship이 모두 별도 의미를 갖지 않을 때만** 병합을 검토한다.
- 구조 대폭 단순화 시 relationship, order, guard, cardinality, boundary를 보존하고 해석에 영향 주는 merge·collapse·drop은 결과와 함께 짧게 보고한다.
- layout position만으로 relationship, order, ownership을 암시하지 않는다. Renderer가 배치를 바꿔도 핵심 의미를 유지한다.
- 의미 없는 node, edge, subgraph, style을 추가하지 않는다.
- 관계 표현 시 색상만 쓰지 말고 label, shape, position 또는 line style을 함께 쓴다.
- 복잡도를 style로 덮지 말고 diagram을 분리하거나 더 단순한 표현으로 바꾼다.
