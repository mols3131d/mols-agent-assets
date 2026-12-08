---
name: mols-harnessing-maintain
description: >-
  Maintain an existing mechanical harness as contracts and tools evolve.
  Use for contract or architecture drift, broken validators, changed execution paths, and invalid exceptions. Not for unrelated simplification or weakening the protected contract.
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

# Harnessing Maintenance

작업에 착수하기 전에 `mols-harnessing`을 로드한다. 이미 로드했다면 재사용한다. 로드할 수 없으면 의존성 누락을 명시한다.

## Goal

의도된 기술 계약과 기존 하네스의 정합성을 복구한다.

## Playbook

- 보호하려던 계약과 현재의 권위 있는 계약, 하네스 설정·실행 결과·변경 이력을 대조한다. 현재 구현이 바뀌었다는 사실만으로 새 계약을 추론하지 않는다.
- 실제 제품 위반, 승인된 계약 변경, 검사 구현 결함, 적용 범위 누락, 도구·환경 문제를 구분한다. 실제 위반을 검사 오류로 간주하지 않는다.
- 계약과 예외의 정본을 기준으로 필요한 하네스와 실행 연결만 갱신한다. 구조 이동·새 영역·도구 버전 변화로 적용 범위와 분석 관계가 달라졌는지 확인한다.
- 기존 예외와 Ratchet 기준을 검토한다. 의도된 계약 변경을 반영하되 검사 실패를 없애기 위해 예외를 확대하거나 기존 위반 기준을 재설정하지 않는다.
- 의도한 효과에 해당하는 기존 사례와 변경된 계약 또는 실행 경로를 재검증한다. 계약 변경과 하네스 수정의 근거를 분리해 전달한다.

검사 통과를 위해 제품의 계약 또는 보호 강도를 임의로 약화하지 않는다. 제품 위반 해결은 허용된 별도 작업 범위로 남긴다.
