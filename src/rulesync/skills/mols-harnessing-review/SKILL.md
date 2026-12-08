---
name: mols-harnessing-review
description: >-
  Review an existing or proposed mechanical harness for necessity and effectiveness.
  Read-only assessment of protected contracts, detection, enforcement, false positives, bypasses, redundancy, diagnostics, and lifecycle cost. Not for fixing or optimizing the harness.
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

## Goal

하네스의 타당성, 실제 보호 효과, 순효용과 유지 가능성을 평가한다.

## Playbook

- 의도된 계약, 현재 하네스의 범위·강도·실행 진입점을 대조한다. 문서·구현·실행 증거를 구분하며 단순히 도구가 존재한다는 사실을 보호 효과로 간주하지 않는다.
- 허용된 정상 사례, 실제 위반, 적용 경계와 현실적인 우회 경로를 확인한다. 검출·차단·예방이 필요한 시점과 실제 효과가 일치하는지 확인한다.
- 필요한 경우 허용된 범위에서 기존 테스트, 임시 검증 사례, 정적 분석을 활용한다. 실제 실행 결과가 없으면 정적 근거가 보장하는 범위를 명시한다.
- 이미 보장된 제약을 반복하는지, 정상적인 구현을 차단하는지, 예외·오탐·실행 지연·추가 컨텍스트가 편익을 상쇄하는지 판단한다. 과잉 하네싱과 보호 누락을 모두 검토한다.
- 위반의 위치와 원인, 진단의 조치 가능성, 계약이 바뀔 때 갱신할 정본과 범위가 명확한지 확인한다.

## Result

문제, 근거, 발생 조건, 영향과 필요한 경우 개선 방향을 보고한다. 확정된 문제와 검증되지 않은 위험을 구분하고 발견사항을 억지로 만들지 않는다. 리뷰 결과는 변경을 강제하지 않으며 리뷰 대상을 수정하지 않는다.
