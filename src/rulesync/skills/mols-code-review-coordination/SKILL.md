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

- 호출자가 정한 범위·인원·전략이 우선이다. 충돌하면 위임 전 우선순위를 확인한다.
- 인원은 실패 경로 차이와 추가 검증의 실익에 맞춘다.
- 구현에 참여하지 않은 리뷰어에게 같은 요구사항·대상 리비전을 준다. 작업 트리를 검토할 때는 미커밋 변경까지 같아야 한다.
- 리뷰어는 서로의 결론 없이 독립 컨텍스트에서 판단한다. 위임 권한이나 독립 컨텍스트가 없으면 미수행 범위를 밝힌다.
- `mols-code-review`로 위임할 때 전체 범위와 담당 관점을 구분한다. 여러 관점에 걸친 실패 경로는 끝까지 추적할 담당자를 정한다.
- 각 리뷰어에게 확인한 경로·조건, 발견사항·근거, 검증 한계를 메시지로만 반환하게 한다. 최종 종합은 조율자만 저장한다.

## Review Strategies

- **Parallel** — 전제와 검증 방법이 같은 질문은 합친다. 관점별 독립 검증을 병렬로 맡긴다.
- **Adversarial** — 같은 상태·범위에 유효한 선행 검토가 없으면 기본 리뷰부터 맡긴다.
  - 별도 리뷰어에게 원자료와 선행 검토 범위만 준다.
  - 독립적으로 찾은 실패 조건 중 선행 검토가 놓친 경로를 검증하게 한다.
- **Hybrid** — Parallel 결과를 중간 종합한다. 판단을 바꿀 검증 공백에만 Adversarial을 적용한다. 공백이 없으면 중간 종합이 최종본이다.

## Synthesis

- 리뷰별 대상 상태와 실제 검증 범위를 대조한다. 다른 리비전의 근거가 현재 대상에도 유효한지 확인한다.
- 끝까지 추적하지 않은 경로와 미검증 공통 가정을 찾는다.
- 원인이 같은 지적은 합치되 출처·원래 식별자와 발생 조건·영향 차이는 남긴다. 같은 테스트나 전제에 따른 결론은 독립 증거로 중복해 세지 않는다.
- 이견은 전제·관찰 결과가 갈린 지점에서 계약·호출 경로·반증으로 검증한다. 남은 이견과 미검증 범위가 결론에 미치는 영향을 밝힌다.
- 수용 판단과 대상 수정은 제외한다. 종합만 맡으면 새 리뷰를 시작하지 않는다.
- 조율자에게 배정받으면 중간·최종 여부를 밝혀 메시지로 반환한다.
- 조율자는 `mols-code-review`의 `Reporting`에 따라 최종 보고한다.
- 기존 결과만 따로 종합할 때 출력 지시가 없으면 Git이 무시하는 숨김 디렉터리에 Markdown 보고서 한 개를 저장한다. 저장이 불가능하면 제약과 본문을 전한다.
