---
name: mols-code-review-follow-up
description: >-
  Recheck prior code review findings and the effects of their subsequent changes.
  Read-only verification of whether earlier findings were valid and addressed, including regressions introduced by attempted fixes. Not a fresh unrestricted PR review.
compatibility: Requires skill mols-code-review
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Follow-up Code Review

작업에 착수하기 전에 `mols-code-review`를 로드한다. 이미 로드했다면 재사용한다.

보고 형식이 정해지지 않은 항목은 [Follow-up Review](templates/review.md)를 참고해 이전 지적의 타당성과 해소 여부를 구분한다.

## Goal

이전 발견사항이 현재 기준에서도 타당한지와 실제로 해소되었는지 판단한다.

## Focus

이전 발견사항의 근거와 계약, 수정의 실효성, 후속 변경으로 발생하거나 악화된 위험.

## Playbook

1. 이전 발견사항의 대상 상태, 문제·발생 조건·영향과 현재 리뷰 상태를 확인한다. 이전 판단을 당시의 계약과 확인 가능한 근거로 검토하고 현재 상태와 대조한다. 당시 근거를 확인하지 못했다면 이전 판단의 타당성을 단정하지 않는다.
2. 발견사항마다 문제를 발생시킨 경로와 수정 내용을 대조한다. 리뷰어가 제안한 방식의 채택 여부가 아니라 원래 문제의 실질적 해소 여부를 판단한다.
3. 이전의 실패 조건, 반례, 검증 결과를 현재 상태에 맞춰 재사용하거나 필요한 검증을 수행한다. 테스트 완화, 증상 은폐, 경로 이동으로 문제가 남았는지 확인한다.
4. 문제 해결 과정에서 바뀐 계약·호출자·상태·실패 경로를 추적하고 관련 회귀를 검토한다. 변경이 다른 위험을 유발했다면 별도 발견사항으로 구분한다.

## Result

이전 발견사항별로 해소, 미해소, 판단 철회·변경, 미검증을 구분하고 근거를 전달한다. 이전 발견사항이 틀렸거나 계약이 의도적으로 바뀌었다면 수정 없이도 판단이 달라질 수 있다. 관련 후속 회귀와 중요한 검증 한계를 보고한다. 이전 발견사항의 해소를 전체 변경 승인으로 확대하지 않는다.
