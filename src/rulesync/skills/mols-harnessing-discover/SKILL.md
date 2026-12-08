---
name: mols-harnessing-discover
description: >-
  Discover valuable mechanical harnessing opportunities without changing the harness.
  Use for recurring agent mistakes, architectural drift, enforceable prose, missing protections, and repetitive mechanical work. Not for reviewing the effectiveness of a specific existing harness or implementing fixes.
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

# Harnessing Discovery

작업에 착수하기 전에 `mols-harnessing`을 로드한다. 이미 로드했다면 재사용한다. 로드할 수 없으면 의존성 누락을 명시한다.

## Goal

하네싱으로 개선할 가치가 있는 문제와 근거를 식별한다.

## Playbook

1. 관련 코드·설계·자연어 규칙·검증기와 접근 가능한 작업 이력, 교정 기록, 리뷰를 조사한다. 실제 위반 사례, 반복 작업 또는 중요한 미보호 계약을 찾는다.
2. 증상에서 근본적인 실패 유형을 구분한다. 정보 접근의 어려움, 잘못된 사용 경로, 제약 누락, 실행 환경 문제 중 무엇이 문제를 허용하는지 확인한다.
3. 보호할 계약, 발생 조건과 영향, 재발 가능성, 기존 수단으로 해결되지 않는 이유를 확인한다. 기계적으로 판정할 수 있는 범위와 남는 의미적 판단을 구분한다.
4. 하네싱의 예상 편익, 비용, 오탐과 변경 마찰을 비교해 유의미한 후보만 남긴다. 필요하면 기존 수단의 활용이나 하네싱하지 않는 대안도 제시한다.

## Result

후보별 근거, 보호할 속성, 발생 조건, 예상 편익과 제약을 전달한다. 확인된 문제와 아직 검증되지 않은 가능성을 구분한다. 발견 자체로 도입을 확정하거나 하네스를 수정하지 않는다.
