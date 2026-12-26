---
name: mols-code-review-coordination
description: >-
  Coordinate multiple independent code reviews or synthesize existing code review reports.
  Use for parallel, adversarial, or hybrid review assignments and reconciling
  conflicting findings. Skip single reviews, individual reviewer assignments,
  and author decisions on feedback.
compatibility: >-
  Delegating reviews requires permission and separate agent contexts.
  Synthesis of existing reports requires neither.
  Final reports require access to the Reporting section of mols-code-review
  and its applicable references, including Artifact when saving a report.
claudecode:
  argument-hint: "[strategy=parallel|adversarial|hybrid]"
copilot:
  argument-hint: "[strategy=parallel|adversarial|hybrid]"
copilotcli:
  argument-hint: "[strategy=parallel|adversarial|hybrid]"
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Code Review Coordination

기존 결과 종합만 요청받으면 [Synthesis](#synthesis)만 적용한다.

## Principles

- 호출자 지정 범위·인원·전략을 우선한다. 조건 충돌 시 위임 전 우선순위를 확인한다. 인원은 실패 경로 차이와 추가 검증 실익에 맞춘다.
- 구현 미참여 리뷰어에게 동일 요구사항과 대상 리비전을 제공한다. 작업 트리 검토 시 미커밋 변경까지 동일 상태로 유지한다.
- 각 리뷰어는 타 리뷰어 결론을 상속하지 않는 독립 컨텍스트에서 판단한다. 위임 권한이나 독립 컨텍스트가 없으면 미수행 범위를 밝힌다.
- `mols-code-review`로 개별 검토 위임 시 전체 범위와 담당 관점을 구분한다. 여러 관점에 걸친 실패 경로는 끝까지 추적할 담당자를 정한다.
- 각 리뷰어에게 확인 경로·조건, 발견사항과 근거, 검증 한계를 메시지로만 반환하게 한다. 조율자만 최종 종합을 저장한다.

## Review Strategies

- **Parallel** — 독립 검증할 관점을 나눠 병렬로 맡긴다. 같은 전제를 같은 방법으로 확인하는 질문은 합친다.
- **Adversarial** — 동일 대상 상태·범위에 유효한 선행 검토가 없으면 기본 리뷰부터 맡긴다. 별도 리뷰어에게 원자료와 선행 검토 범위만 제공한다. 독립 도출한 실패 조건 중 선행 검토가 놓친 경로를 검증하게 한다.
- **Hybrid** — Parallel 결과를 중간 종합한다. 판단을 바꿀 검증 공백에만 Adversarial을 적용한다. 공백 없으면 중간 종합을 최종 결과로 쓴다.

## Synthesis

- 리뷰별 대상 상태와 실제 검증 범위를 대조한다. 다른 리비전 근거가 현재 대상에도 유효한지 확인한다. 끝까지 추적하지 않은 경로와 공통 가정한 미검증 조건을 찾는다.
- 동일 원인 지적은 합치되 출처·원래 식별자와 발생 조건·영향 차이를 남긴다. 같은 테스트나 전제에 의존한 결론은 독립 증거로 중복 계산하지 않는다.
- 이견은 전제와 관찰 결과가 갈리는 지점에서 계약·호출 경로·반증으로 검증한다. 남은 이견과 미검증 범위가 결론에 미치는 영향을 밝힌다.
- 종합에 지적 수용 판단이나 검토 대상 수정을 포함하지 않는다. 종합만 맡았으면 새 리뷰를 시작하지 않는다. 조율자에게 배정받았으면 중간·최종 여부를 밝혀 메시지로 반환한다.
- 조율자는 `mols-code-review`의 `Reporting` 기준으로 최종 보고한다. 기존 결과만 별도 종합 시 출력 지시가 없으면 Git이 무시하는 숨김 디렉터리에 Markdown 보고서 한 개를 저장한다. 저장 불가 시 제약과 본문을 전달한다.
