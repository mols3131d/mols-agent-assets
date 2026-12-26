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

관계·절차·책임·상태·시간·구조를 한눈에 읽는 Mermaid diagram-as-code를 작성·개선한다.

## References

최신 문법·유형별 지원·버전별 기능의 의미는 **대상 renderer와 Mermaid 공식 문서**를 따른다. 자료와 예제는 유형 선택·의미 보존·이식성·설계 패턴 참고용이다.

- 생성 또는 유형·구조 변경 → [Mermaid Diagram Reference](references/mermaid-diagrams.md)
- theme, 강조, 기존 visual language에만 → [Style Policy](references/style-policy.md)
- 문법 확인 또는 표기에 따라 의미가 달라지는 편집(Wardley 좌표, C4Dynamic 배치 등) → [Examples](references/examples/README.md)에서 해당 유형만
- render, export, syntax error, 호환성, renderer 신뢰 경계 확인 → [Verification](references/mermaid-verification.md)

## Workflow

1. 그림마다 독자의 핵심 질문 하나를 한 문장으로 쓴다.
2. 중심 구조에 가장 적합한 유형을 고른다. 이식성이나 최신 기능이 중요하면 대상 renderer 지원을 확인한다.
3. 원문에 근거한 핵심 entity, participant, state, boundary, relationship만 먼저 그린다.
4. 생성·구조 재설계 시 기본 viewport는 width:height 약 3:4다. 세로 스크롤을 허용한다. 동급 그룹은 세로 배치를 우선하되 내부 흐름은 정보 구조에 맞춘다.
5. 복잡하면 개요와 상세로 나눈다.
6. Inline Markdown, `.mmd`, rendered artifact 중 필요한 것만 만든다.
7. 필요한 검증 후 renderer 제약·fallback·미검증 항목을 보고한다.

## Semantic Fidelity

- 원문에 없는 관계, 방향, 순서, ownership, cardinality, 상태, 의존성, 인과를 사실로 쓰지 않는다.
- 가독성을 위한 배치·그룹화로 새 사실을 암시하지 않는다.
- 요청상 추론이 필요하면 label이나 설명에 가정·추론을 밝혀 사실과 구분한다.
- 모호하면 edge나 상태를 지어내지 않는다. 생략·중립 표현·불확실성 명시를 우선한다.

## Editing Rules

- 요청 범위만 수정한다. direction, grouping, naming, theme, visual language는 필요할 때만 바꾼다.
- 정보 구조에 맞는 유형을 쓴다. 익숙하다는 이유로 flowchart만 쓰지 않는다.
- node, edge, boundary는 독립된 의미가 필요하다. 반복 요소는 **identity, responsibility, ownership, state, provenance, boundary, relationship 모두 독립 의미가 없을 때만** 병합을 검토한다.
- 대폭 줄여도 관계, 순서, guard, cardinality, 경계는 보존한다. 해석에 영향이 있는 merge·collapse·drop은 결과와 함께 요약한다.
- 위치만으로 관계, 순서, ownership을 암시하지 않는다. 재배치에도 의미를 보존한다.
- 무의미한 node, edge, subgraph, style은 넣지 않는다.
- 관계는 색상 외에 label, shape, position 또는 line style로도 표시한다.
- 복잡하면 style로 덮지 말고 분할하거나 단순화한다.
