---
name: mols-code-review-differential
description: >-
  Review a PR, commit, patch, or worktree change set against a defined baseline.
  Use for read-only review across the requested changes, including when focused on one quality aspect such as concurrency.
  Assess change intent, unnecessary changes, regressions, and introduced or worsened defects.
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

# Differential Code Review

작업에 착수하기 전에 `mols-code-review`를 로드한다. 이미 로드했다면 재사용한다.

보고 형식이 정해지지 않은 항목은 [Differential Review](templates/review.md)를 참고해 비교 기준을 밝히고 변경으로 생긴 문제와 기존 위험을 구분한다.

## Goal

변경 목적을 충족하는지, 변경이 기존 계약을 훼손하거나 새로운 문제를 유발하는지 판단한다.

## Focus

변경의 필요성과 범위, 정확성·회귀·호환성, 변경으로 달라진 신뢰·상태·실패 경계, 테스트 실효성, 불필요한 복잡성.

## Playbook

### Comparison Basis

- 요청된 변경 범위와 비교 기준, 검토할 실제 상태를 확인한다. PR의 비교 기준과 현재 head, 커밋 범위, 작업 트리의 staged·unstaged·추가 파일 중 요청에 포함되는 부분을 구분한다. 임의의 비교 기준으로 바꾸지 않는다.
- 요구사항·이슈·명세와 변경 목적을 파악하고 Diff에서 의도된 변경과 부수 변경을 구분한다. 구현자의 설명은 단서로 사용하고 계약의 정본과 대조한다.

### Trace the Delta

- 추가된 코드뿐 아니라 삭제·이동·기본값·설정·등록·스키마·테스트의 변경이 관찰 가능한 동작을 어떻게 바꾸는지 추적한다.
- 변경된 계약의 실제 소비자와 영향받는 실행·데이터 경계를 찾아, 관련 코드가 Diff 밖에 있더라도 확인한다. 동작 변경이 의도되었는지와 의도 밖의 회귀를 구분한다.
- 버그 수정에서는 근본 원인과 재발 경로, 리팩토링에서는 보존해야 할 동작과 변경 비용, 신규 기능에서는 요구 충족과 불필요한 확장에 집중한다.
- 추가·변경된 테스트가 변화한 계약을 구별하는지 검토한다. 삭제·완화된 assertion이나 테스트가 기존에 보호하던 중요한 동작도 확인한다.

### Verify Attribution

- 필요한 경우 변경 전후 코드, 계약, 실행 결과를 대조한다. 재현 가능한 회귀는 의도한 실패 조건에서 차이가 나타나는지 확인한다.
- 변경이 문제를 유발·악화했는지, 기존 문제를 그대로 유지했는지, 요구된 해결을 누락했는지 구분한다. 기준 상태가 확인되지 않으면 발생 귀속을 단정하지 않는다.
- 변경과 무관한 기존 문제는 변경 결함으로 보고하지 않는다. 현재 요구나 판단에 중요한 기존 위험은 별도로 구분한다.
