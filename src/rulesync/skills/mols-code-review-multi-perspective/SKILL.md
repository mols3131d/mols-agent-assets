---
name: mols-code-review-multi-perspective
description: >-
  Guide independent agent code reviews only for complex, difficult work.
  Choose review focuses, combine standard and adversarial reviews, or synthesize
  independent findings. Skip routine work and individual reviewer assignments.
compatibility: Delegating reviews requires permission and runtime support for separate agent contexts.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Multi-Perspective Code Review

결과 종합만 맡았다면 리뷰 절차를 건너뛴다.

## Review Focus and Strategy

복잡하고 어려운 작업에서도 한 번의 일반 리뷰로 충분하면 추가 리뷰를 요청하지 않는다. 요청된 검토 범위(Scope) 안에서 단일 리뷰가 놓칠 위험을 기준으로 다음을 정한다.

- **Focus** — 호환성, 신뢰성 등 검토할 관점을 고르고, 판단을 바꿀 수 있는 구체적인 질문으로 좁힌다.
- **Strategy** — 각 관점에서 어떻게 검토할지 정한다. Standard는 요구사항과 계약에 비춰 동작을 확인한다. Adversarial은 별도 에이전트가 앞선 리뷰에서 놓친 조건을 찾아 원래 산출물을 검증한다.

## Playbooks

현재 조건에 맞는 플레이북만 읽는다.

- [Adversarial Review](references/adversarial.md) — 한 관점을 Standard → Adversarial 순으로 깊이 검토할 때.
- [Parallel Review](references/parallel.md) — 서로 다른 관점의 Standard 리뷰를 독립적으로 병렬 수행할 때.
- [Hybrid Review](references/hybrid.md) — 병렬 결과를 종합한 뒤에도 중요한 공백이 남아 일부 관점에만 Adversarial을 추가할 실익이 비용을 웃돌 때.

호출자는 같은 리비전과 요구사항을 기준으로 각 리뷰를 별도 에이전트에 읽기 전용으로 맡긴다. 담당 질문, 판단 기준, 필요한 원자료를 전달한다. 독립 실행이 불가능하면 제약과 미검토 범위를 밝힌다.

## Review Synthesis

리뷰 결과를 종합할 때만 [Review Synthesis](references/synthesis.md)를 읽는다. 종합 주체는 이 스킬에서 지정하지 않는다.
