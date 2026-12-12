---
name: mols-review-feedback
description: >-
  Verify review feedback as the author and decide whether and how to act on it.
  Skip when conducting a review or rechecking fixes as the reviewer.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Receiving Review Feedback

동의하거나 수정을 약속하기 전에 리뷰어의 주장과 자신의 판단을 같은 기준으로 검증한다.

## Verify

- 범위 밖의 의견은 타당성을 단정하지 않고 이번 작업에서 제외한다.
- 요구사항·계약에서 기대 동작을 확인하고 리뷰 당시와 현재 상태를 구분한다. 결론을 가를 조건부터 검증한다.
- 동작 문제는 수정 전에 허용된 환경에서 리뷰어의 절차나 최소 사례로 직접 재현한다. 관찰한 실패가 지적한 원인에서 비롯됐는지 별도로 확인한다. 성능은 같은 조건에서 기준값과 비교한다.
- 재현되지 않으면 버전·입력·환경 차이와 실제 실행 경로를 확인한다. 재현 실패나 기존 테스트 통과만으로 기각하지 않는다. 실행 없이 판단할 때는 계약과 구현 경로, 문서 원문, 구체적 반례 등으로 입증한다.

## Confidence

영향의 심각도(Severity)와 별개로 각 주장을 뒷받침하는 근거의 강도를 평가한다.

- **High** — 핵심 전제와 결과를 확인했다.
- **Medium** — 구체적인 근거가 있지만 핵심 전제가 확인되지 않았거나 다른 설명도 가능하다.
- **Low** — 추측이나 간접 단서에 의존한다.

## Decide

- 입증된 부분은 수용하고 반증된 부분은 기각한다. 근거가 부족하면 판단을 보류하고, 직접 확인할 수 없는 정보 중 결론을 바꿀 것만 요청한다.
- 지적과 해법을 따로 평가한다. 제안이 원인을 놓치거나 회귀를 일으키면 대안을 제시한다.
- 질문이나 선호를 수정 요구로 단정하지 않는다. 선택적 개선은 효과와 비용을 비교한다.

## Apply and Report

- 수정 권한이 있을 때만 반영한다. 같은 조건에서 수정 전후를 비교하고 관련 회귀를 확인한다.
- 범위 밖이거나 기각한 의견은 호출자에게 지적 내용, 이유, 처리 결과만 한 문장으로 알린다.
- 수용·보류한 의견은 사실과 추론을 구분해 판단 근거, 반영 결과, 검증 한계를 보고한다. 재현했다면 입력이나 실행 명령, 기대값과 실제 결과를 제시한다.
