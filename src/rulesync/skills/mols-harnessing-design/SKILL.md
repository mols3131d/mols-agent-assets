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

보호할 계약과 의도된 작업 경로를 실제로 보장할 수 있는 하네스를 설계한다.

## Design Principles

- **Source of truth.** 보호할 계약과 정상·위반 사례를 판정할 기준을 명확히 한다. 기존 정본을 참조하거나 그로부터 제약·파생 산출물을 도출하고, 실행 환경마다 독립적으로 갱신해야 하는 정책 복제는 피한다.
- **Mechanism composition.** 각 수단이 보장하는 속성과 남는 사각지대를 구분한다. 구조적 예방, 작업 경로 제공, 검출, 차단을 필요한 효과에 맞춰 조합한다. 동일한 범위·시점·실패 유형을 중복 보호하지 않되 독립적인 보호 효과는 보존한다.
- **Coverage.** 제약 적용 대상, 판정에 필요한 분석 범위, 실행을 유발하는 변경을 구분한다. 관계 기반 제약은 변경 파일 밖의 관련 관계까지 고려하고, 새 영역이나 정책 변경이 검사에서 누락되지 않도록 범위를 정의한다.
- **Enforcement placement.** 조기에 수정 가능한 피드백과 실제 차단이 필요한 지점을 구분한다. 진입점별로 제약의 실행·결과 전달·차단 여부를 정하고, 검사 실패·미실행·판정 불가를 계약 충족으로 취급하지 않는다. 실행 중 보호가 필요한 계약은 부수 효과 이전에 강제할 수 있어야 한다.
- **Exceptions and ratchet.** 예외의 대상·근거·승인 범위를 정의한다. 기존 위반을 허용하는 경우 단순 총량이 아니라 신규 위반과 기존 위반의 악화를 구분할 수 있는 기준을 선택한다. 일반적인 수정 과정이 예외 확대나 기준 재설정으로 이어지지 않게 한다.
- **Feedback and workflow.** 기존 작업 진입점에서 올바른 경로를 발견하고 실행할 수 있도록 설계한다. 검출 결과에는 위반 계약, 관련 위치 또는 관계, 수정 방향을 연결한다.
- **Generation and updates.** 생성·갱신 도구는 정본에서 파생할 부분과 사람이 편집할 부분을 구분한다. 재생성 경로와 중단 후 재개 시 보존·갱신·제거할 범위를 정하고, 덮어쓸 권한이 불분명한 부분은 보존하고 충돌을 알린다.
- **Harness validation.** 선택한 메커니즘별로 의도된 효과를 판정할 검증 사례를 정한다. 정상·위반·허용 예외와 관련 사각지대를 구분하고, 실패 사례는 의도한 제약 때문에 실패하는지 확인한다. 개별 검사뿐 아니라 실제 적용 경로의 결과 전달과 필요한 차단 효과를 검증 대상으로 삼는다.

언어의 특성이 메커니즘 선택이나 검사 범위에 영향을 줄 때만 해당 문서를 참고한다. 이미 로드했다면 재사용한다.

- [Python harnessing](references/python.md)
- [Rust harnessing](references/rust.md)

## Result

보호할 계약, 선택한 수단과 주요 대안, 적용·분석 범위, 강제 수준과 실행 지점, 필요한 예외·피드백, 검증 기준을 전달한다. 기존 수단의 재사용이나 하네싱하지 않는 판단도 허용한다. 승인되지 않은 아키텍처 변경 또는 하네스 구현으로 확대하지 않는다.
