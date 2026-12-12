---
name: mols-harnessing-optimize
description: >-
  Optimize existing mechanical harnesses while preserving their required protection.
  Use to remove redundant or obsolete controls, reduce false positives and overhead, simplify maintenance, or retire replaced prose. Not for changing the protected contract or repairing unrelated drift.
compatibility: Requires skill mols-harnessing
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Harnessing Optimization

작업에 착수하기 전에 `mols-harnessing`을 로드한다. 이미 로드했다면 재사용한다. 로드할 수 없으면 의존성 누락을 명시한다.

## Goal

필요한 보호 효과를 유지하면서 하네싱의 실행·관리·변경·컨텍스트 비용과 작업 마찰을 줄인다.

## Playbook

- 하네스별 보호 계약, 실제 적용 범위·시점, 작동 근거, 반복 작업과 오탐·예외 처리 비용을 확인한다. 실행 시간이나 규칙 수만으로 가치를 단정하지 않는다.
- 구조나 네이티브 기능이 이미 보장하는 제약, 같은 목적의 중복 검증, 불필요한 예외, 낡은 검사와 취약한 대리 지표를 찾는다. 다른 실패 유형·경계·시점의 독립적 보호는 중복으로 보지 않는다.
- 제거, 통합, 적용 범위 축소, 더 단순한 메커니즘으로의 대체를 비교한다. 변경하지 않는 선택도 허용한다.
- 기계적 하네스로 대체된 자연어 지침은 실제 보호 효과를 확인한 뒤 정리한다. 금지와 작업 안내가 함께 있으면 각각 대체됐는지 판단한다. 직접 편집이 차단돼도 필요한 시점에 정본 위치나 재생성 명령을 알려 주는 유일한 안내는 남긴다. 기계화되지 않은 의미적 판단, 예외, 기술 계약의 정본도 유지한다.
- 허용된 범위에서 최소 변경을 수행하고 의도한 효과에 맞는 사례, 적용 범위·시점과 실제 사용 비용을 변경 전후로 대조한다. 비용 절감은 측정하거나 관찰 가능한 근거로 판단한다.

필요한 계약과 안전 경계를 완화하거나 검증 실패를 숨기면서 비용을 줄이지 않는다.
