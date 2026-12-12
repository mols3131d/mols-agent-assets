---
name: mols-code-review-holistic
description: >-
  Review the current state of a bounded codebase, component, or implementation.
  Read-only review of structural and behavioral quality regardless of when problems arose. Use for a whole-target assessment, not a diff-only review or a single specified question.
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

# Holistic Code Review

작업에 착수하기 전에 `mols-code-review`를 로드한다. 이미 로드했다면 재사용한다.

보고 형식이 정해지지 않은 항목은 [Holistic Review](templates/review.md)를 참고해 검토 범위와 검증 한계를 명시한다.

## Goal

지정된 대상의 현재 상태에서 중요한 결함과 구조적 위험, 실질적인 품질 개선 기회를 판단한다.

## Focus

핵심 동작과 불변식, 책임·소유권·의존성, 변경 용이성, 신뢰성·보안·성능 및 운영 위험 중 대상에 중요한 관점.

## Playbook

### Map the Target

- 요청 범위와 시스템의 목적, 주요 계약을 확인한다. 디렉터리·패키지·공개 진입점과 실제 책임·의존성 관계를 파악한다.
- 핵심 사용 흐름과 데이터·상태의 소유자, 제약을 강제하는 지점 및 외부 경계를 찾는다. 파일 구조만 보고 실제 아키텍처를 단정하지 않는다.
- 영향이 큰 기능·불변식, 높은 변경 비용과 알려진 실패 이력을 기준으로 검토할 경로를 좁힌다. 전체 파일을 읽거나 모든 관점을 균등하게 검토할 필요는 없다.

### Trace and Challenge

- 중요 흐름에서 입력, 상태 변화, 제어·데이터 전달, 실패·복구 및 최종 관찰 결과를 연결한다. 경계와 계약의 불일치를 찾는다.
- 책임 혼합, 순환 의존, 과도한 결합, 숨은 상태·부수 효과가 실제 이해·변경·검증 비용 또는 정합성 위험을 증가시키는지 판단한다.
- 중요한 가정이 깨지는 정상적인 사용·실패 조건을 추적한다. 이미 보호되는 위험과 현실적으로 도달 가능한 실패를 구분한다.
- 기존 검증과 하네스가 핵심 계약과 경계를 실제로 보호하는지 확인하고 결정적인 검증 공백을 식별한다.

### Synthesize

변경 시점과 무관하게 문제의 근거와 현재 영향을 판단한다. 서로 연결된 증상은 근본 원인 단위로 통합하고 구조적 우려와 확정 결함을 구분한다. 검토한 주요 경로와 제외·미검증 영역을 명시하며 부분 탐색을 전수 감사로 표현하지 않는다.
