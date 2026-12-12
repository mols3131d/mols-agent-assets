---
name: mols-code-review-targeted
description: >-
  Answer a specific code review question about a stated behavior, contract, or failure hypothesis.
  Use for read-only investigation aimed at resolving that question, including questions about a change in a PR.
  Use Follow-up to recheck specific prior findings.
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

# Targeted Code Review

작업에 착수하기 전에 `mols-code-review`를 로드한다. 이미 로드했다면 재사용한다.

보고 형식이 정해지지 않은 항목은 [Targeted Review](templates/review.md)를 참고해 각 질문에 대한 판단과 근거를 제시한다.

## Goal

명시된 쟁점에 대한 판단을 결정할 수 있는 근거와 반례를 확보한다.

## Focus

질문의 판단 기준, 관련 동작·계약·가설, 판단에 직접 영향을 주는 인접 경계.

## Playbook

1. 질문과 판단 기준을 명확히 한다. 특정 계약에 관한 질문이면 기대 동작과 위반 조건을, 결함 가설이면 발생 조건과 반증 조건을 정한다.
2. 대상 코드·계약·실제 호출자·검증 증거에서 가장 가까운 결정적 근거를 찾는다. 필요한 경우 관찰 가능한 결과까지 실행 경로를 추적한다.
3. 주어진 가설을 사실로 취급하지 않는다. 반례와 보호 장치, 대안 설명을 대조하며 판단을 바꿀 검증을 우선한다. 변경 귀속이 질문의 일부라면 관련 비교 기준도 확인한다.
4. 근거가 충분하면 쟁점의 성립·기각 또는 조건부 판단을 설명한다. 결정적 근거가 부족하면 필요한 정보나 검증 한계를 남긴다.

주된 질문의 판단에 직접 필요하지 않은 광범위한 리뷰로 확대하지 않는다. 탐색 중 별도의 중대한 문제를 발견했다면 요청된 쟁점과 구분한다. 결함 발견을 전제하지 않으며 충분한 반증을 확보하면 종료한다.
