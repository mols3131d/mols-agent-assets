---
name: mols-harnessing-review
description: >-
  Review an existing or proposed mechanical harness for necessity and effectiveness.
  Read-only assessment of workflow benefits, protected contracts, detection, enforcement, false positives, bypasses, redundancy, diagnostics, and lifecycle cost. Not for fixing or optimizing the harness.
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

# Harnessing Review

작업에 착수하기 전에 `mols-harnessing`을 로드한다. 이미 로드했다면 재사용한다. 로드할 수 없으면 의존성 누락을 명시한다.

## Goal

하네스의 타당성, 실제 보호 효과, 순효용과 유지 가능성을 평가한다.

## Playbook

- 의도된 계약과 하네스의 범위·강도·실행 진입점을 대조한다. 설계만 검토할 때는 제안의 타당성과 검증 가능성을 판단하며 아직 구현되지 않은 효과를 검증된 것으로 보거나 구현 부재 자체를 결함으로 간주하지 않는다. 구현이 있다면 문서·구현·실행 증거를 구분한다.
- 의도한 효과에 맞는 대표 사례와 적용 경계를 검토한다. 위반의 검출·차단·예방이 목적이라면 위반 사례와 현실적인 우회 가능성을 살피고 효과가 필요한 시점에 작동하는지 확인한다.
- 작업을 지원하는 도구라면 같은 작업을 기준으로 도입 전후에 사용자가 직접 찾을 정보, 내릴 결정, 반복할 입력을 비교한다. 실제로 줄어드는 일과 그대로 남거나 다른 단계로 옮겨가는 일을 구분한다. 예를 들어 생성기가 파일 편집을 대신해도 사용자가 등록할 경로를 모두 찾아 입력해야 한다면 탐색 부담은 남는다.
- 필요한 경우 허용된 범위에서 기존 테스트, 임시 검증 사례, 정적 분석을 활용한다. 실제 실행 결과가 없으면 정적 근거가 보장하는 범위를 명시한다.
- 이미 보장된 제약을 반복하는지, 정상적인 구현을 차단하는지, 예외·오탐·실행 지연·추가 컨텍스트가 편익을 상쇄하는지 판단한다. 과잉 하네싱과 보호 누락을 모두 검토한다.
- 진단을 제공하는 경우 원인과 위치, 조치 방향이 명확한지 확인한다. 계약이 바뀔 때 갱신할 정본과 범위를 판단한다.

## Result

문제, 근거, 발생 조건, 영향과 필요한 경우 개선 방향을 보고한다. 확정된 문제와 검증되지 않은 위험을 구분하고 발견사항을 억지로 만들지 않는다. 리뷰 결과는 변경을 강제하지 않으며 리뷰 대상을 수정하지 않는다.
