---
name: mols-code-review-multi-perspective
description: >-
  Coordinate independent code reviews on request or for complex work.
  Combine standard and adversarial reviews or synthesize findings.
  Skip routine work unless explicitly requested. Skip individual reviewer assignments.
compatibility: >-
  Prefer mols-code-review for reviews and mols-code-review-response for synthesis and acceptance.
  If either skill is unavailable, follow equivalent guidance from other skills or documents for that task.
  Delegating reviews requires permission and runtime support for separate agent contexts.
claudecode:
  argument-hint: "[scope=...] [focus=...] [strategy=parallel|adversarial|hybrid] [reviewers=N] [acceptance=caller|lead|independent]"
copilot:
  argument-hint: "[scope=...] [focus=...] [strategy=parallel|adversarial|hybrid] [reviewers=N] [acceptance=caller|lead|independent]"
copilotcli:
  argument-hint: "[scope=...] [focus=...] [strategy=parallel|adversarial|hybrid] [reviewers=N] [acceptance=caller|lead|independent]"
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

결과 종합만 맡았다면 [Review Synthesis](#review-synthesis)로 이동하라.
수용 판단만 맡았다면 최종 종합 결과를 받은 뒤 [Verify and Decide](#verify-and-decide)로 이동하라.

## Arguments

호출자가 자연어나 `key=value`로 지정한 조건을 따르라. 모든 인자는 선택 사항이다.

- `scope` — 검토 범위와 기준 리비전
- `focus` — 검토 관점 하나 이상. 여러 관점은 쉼표로 구분한다.
- `strategy` — `parallel`, `adversarial`, `hybrid` 중 적용할 검토 방식
- `reviewers` — 독립 리뷰어 수. 종합이나 수용 판단만 맡은 에이전트는 제외한다.
- `acceptance` — 최종 수용 판단 담당자. 기본값은 `caller`다.

호출자가 지정하지 않은 검토 범위, 관점, 전략과 리뷰어 수는 작업 위험, 기존 검증 범위, 추가 검토의 실익과 비용을 고려해 결정하라.
독립 리뷰 요청이 없고 Standard 리뷰 한 번으로 충분하면 추가 리뷰를 생략하라.
지정한 조건이 서로 충돌하면 위임 전에 충돌하는 조건을 밝혀 우선순위를 확인하라.

## Scope, Focus and Strategy

- **Scope** — 호출자가 요청한 검토 대상과 판단 범위를 정하라. 특정 질문만 요청했다면 그 질문으로 범위를 한정하라.
- **Focus** — 범위 안에서 호환성, 신뢰성 등 우선 검토할 관점을 정하라. 관점별로 판단을 바꿀 수 있는 질문을 도출하라.
- **Strategy** — 관점별로 검토 방식을 선택하라.
  - **Standard** — 실제 동작이 요구사항과 계약을 충족하는지 확인하라.
  - **Adversarial** — 별도 에이전트에게 Standard 리뷰가 놓친 조건을 찾아 원래 산출물에서 검증하도록 하라.

## Delegation

독립 실행에 필요한 권한이나 런타임 지원이 없으면 리뷰 위임을 건너뛰어라. 이 경우 제약과 검토하지 못한 범위를 밝혀라.

각 플레이북에서 리뷰를 위임할 때마다 다음 순서를 따르라.

1. 같은 리비전과 요구사항을 기준으로 원자료를 준비하라. 작업 트리를 검토하면 미커밋 변경도 같은 상태로 유지하라.
2. 요청에 원래 Scope와 리뷰어별 Focus, 담당 질문을 구분해 적어라. 변경이나 코드 전반을 맡길 때는 질문을 탐색의 출발점으로 표시하라. 질문에 답한 뒤에도 해당 관점에서 남은 범위를 검토하도록 하라.
3. 판단 기준과 적용할 지침을 포함하라. 개별 리뷰에는 `mols-code-review`를 지정하라. 사용할 수 없으면 다른 스킬이나 문서의 코드 리뷰 지침을 지정하라.
4. 플레이북에서 요구하는 자료까지 갖춘 뒤 완성한 요청과 원자료를 함께 별도 에이전트에 읽기 전용으로 맡겨라.

## Playbooks

현재 조건에 맞는 플레이북만 읽어라.

- [Adversarial Review](references/adversarial.md) — 한 관점을 깊이 검토하려면 Standard에 이어 Adversarial을 수행하라.
- [Parallel Review](references/parallel.md) — 여러 관점을 독립적으로 검토하려면 관점별 Standard 리뷰를 병렬로 수행하라.
- [Hybrid Review](references/hybrid.md) — 병렬 리뷰를 종합한 뒤 중요한 검증 공백이 남은 관점에만 Adversarial을 적용하라.

## Review Synthesis

리뷰 결과를 종합할 때만 [Review Synthesis](references/synthesis.md)를 읽어라. 종합 중에는 검토 대상을 수정하거나 리뷰 문서에 작성자 응답을 기록하지 마라.

- **Intermediate Synthesis** — Hybrid에서 병렬 리뷰 결과를 바탕으로 추가 검증이 필요한 범위를 정하라. 수용 판단은 유보하라.
- **Final Synthesis** — 예정된 리뷰가 모두 끝나면 전체 결과와 남은 검증 한계를 종합하라. Hybrid에서 추가 리뷰가 필요 없으면 중간 종합 결과를 최종 결과로 사용하라.

종합만 맡았다면 중간 결과인지 최종 결과인지 밝혀 호출자에게 전달하고 종료하라.

## Review Acceptance

최종 종합 후에만 `acceptance`에 따라 수용 판단을 진행하라.

- `caller` — 리뷰를 조율한 호출자가 판단한다. 호출자가 사람이면 근거와 미해결 쟁점을 전달하고 판단을 기다려라.
- `lead` — 기존 리뷰어 중 주 리뷰어가 판단한다. 지정된 주 리뷰어가 없으면 호출자가 기존 리뷰어 중 한 명을 선정한다.
- `independent` — 개별 리뷰와 종합에 참여하지 않은 별도 에이전트에게 읽기 전용으로 맡겨라.

다른 담당자에게 맡길 때는 대상 리비전, 요구사항, 리뷰 원문과 종합 결과를 함께 전달하라.
지정한 담당자에게 맡길 수 없으면 제약을 밝히고 수용 판단을 보류하라.

### Verify and Decide

`mols-code-review-response`의 Verify와 Decide에 따라 각 주장을 검증하고 판단하라.
해당 스킬을 사용할 수 없으면 다른 스킬이나 문서의 코드 리뷰 수용 지침을 따르라.
각 판단과 근거를 원래 지적에 연결해 호출자에게 전달하라.

수용 판단만 맡았다면 여기서 종료하라.
작성자 대응까지 요청받았다면 수용 판단이 끝난 뒤 권한 범위 안에서 수정·보고 절차를 따르라.
