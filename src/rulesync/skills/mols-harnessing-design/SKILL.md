---
name: mols-harnessing-design
description: >-
  Design a mechanical harness for a known problem or invariant without implementing it.
  Use to choose mechanisms, scope, enforcement strength, exceptions, feedback, and validation criteria. Not for deciding a new product architecture or writing the harness.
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

# Harnessing Design

작업에 착수하기 전에 `mols-harnessing`을 로드한다. 이미 로드했다면 재사용한다. 로드할 수 없으면 의존성 누락을 명시한다.

## Goal

보호할 계약에 맞는 경제적 하네싱 설계를 결정한다.

언어별 계약을 하네싱할 때에는 해당 reference를 참고한다. 이미 로드했다면 재사용한다.

- [Python harnessing](references/python.md)
- [Rust harnessing](references/rust.md)

## Playbook

- 의도된 계약과 그 정본, 발생 가능한 위반, 허용해야 할 정상 변형을 확인한다. 보호 대상과 검사 대상의 범위를 구분한다.
- 기존 구조·가시성·타입·공개 API·네이티브 도구·커스텀 검사 등 대안을 비교한다. 제약이 의미하는 실제 코드 관계나 동작을 판별할 수 있는 수단을 선택한다.
- 적용 범위, 실행 진입점, 검출·차단 시점과 강도를 정한다. 피해가 실행 중 발생하는 제약은 사후 검사만으로 차단했다고 보지 않는다.
- 기존 위반과 예외가 있으면 범위와 근거를 구분한다. 필요하면 점진적 적용 또는 Ratchet을 사용하되 기준의 무단 완화가 정상 경로가 되지 않게 한다.
- 선택한 강도와 메커니즘에 맞는 대표 사례, 적용 경로와 피드백을 기준으로 검증 방법을 정한다. 구현 및 향후 변경 비용을 함께 고려한다.

## Result

보호할 계약, 선택한 수단과 대안, 적용 범위, 강도, 피드백 및 검증 기준을 전달한다. 기존 수단의 재사용이나 하네싱하지 않는 판단도 허용한다. 승인되지 않은 아키텍처 변경 또는 하네스 구현으로 확대하지 않는다.
