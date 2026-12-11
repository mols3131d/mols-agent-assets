---
name: mols-harnessing-discover
description: >-
  Discover worthwhile mechanical harnessing opportunities in codebases and agent workflows.
  Use when asked to identify what to harness, including coding-agent anti-patterns.
  Not for general code review or designing, implementing, or reviewing a specific harness.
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

코드베이스와 개발 환경에서 보호할 계약, 예방할 에이전트 실패, 기계적으로 지원할 작업을 능동적으로 발굴한다. 실제 실패 이력이 없어도 탐색한다.

## Discovery Heuristics

- **Unprotected invariants.** 아키텍처 경계, 의존성 방향, 공개 API, 데이터·상태·권한 계약처럼 위반 비용이 큰 속성 중 구조나 검증으로 보장되지 않는 것을 찾는다.
- **Enforceable prose.** 자연어 지침, 리뷰 관례, 수동 체크리스트에서 명확한 판정 조건이나 정형화된 작업을 찾는다.
- **Invalid paths.** 잘못된 상태·입력·접근·호출 순서가 쉽게 허용되거나 오류가 발생한 뒤에야 드러나는 경로를 찾는다.
- **Correct-work friction.** 정본, 사용 가능한 API, 관련 계약과 실행 방법을 찾기 어렵거나 올바른 작업에 반복적인 탐색·판단이 필요한 지점을 찾는다.
- **Mechanical repetition.** 반복되는 보일러플레이트, 파생 산출물 생성·동기화, 환경 준비, 검증 작업에서 자동화 기회를 찾는다.
- **Feedback and coverage gaps.** 기존 보호 수단이 닿지 않는 변경·실행 경로, 늦은 피드백, 원인과 조치 방향을 알기 어려운 진단을 찾는다.

## Agent Anti-Patterns

다음은 코딩 에이전트 작업에서 주의할 탐색 단서다. 언어·도구별 의미와 실제 계약을 기준으로 판단하며, 단서 자체를 위반이나 에이전트가 발생시킨 문제의 증거로 취급하지 않는다.

| Anti-Pattern | Discovery Signals |
| --- | --- |
| Contract guessing | 실제 API·스키마·설정과 불일치하는 호출, 추정한 데이터 형태, 확인하지 않은 버전별 동작에 대한 의존 |
| Boundary erosion | 내부 구현 직접 접근, 의존성 방향 위반, 정규 진입점이나 공통 정책을 우회하는 별도 경로 |
| Duplicate implementation | 기존 기능·유틸리티·도메인 규칙의 재구현, 서로 다른 정본, 반복되는 변환·검증 로직 |
| Accidental complexity | 실질적 책임 없는 래퍼, 근거 없는 옵션·추상화·호환 계층, 국소 변경의 불필요한 확산 |
| Type and contract weakening | 과도하게 넓은 타입, 근거 없는 단언·검사 억제, 유효하지 않은 상태를 허용하도록 완화된 제약 |
| Failure masking | 실패를 성공·빈 값으로 처리하는 fallback, 원인을 숨기는 예외 처리, 실패 조건을 방치하는 재시도 |
| Superficial fixes | 증상별 특수 분기, 하드코딩된 결과, 임시 구현이 실제 동작 경로에 남는 경우, 동일 원인의 반복 교정 |
| Verification degradation | 약화·삭제·누락된 검증, 실제 계약과 분리된 mock이나 assertion, 검사 설정의 의도하지 않은 완화 |
| Premature completion | 일부 검사 통과를 전체 계약 충족으로 간주, 실제 실행 경로 미검증, 완료 보고와 관측 결과의 불일치 |
| Context and execution drift | 오래된 문서·가정에 따른 변경, 잘못된 환경·경로에서의 작업, 세션 간 상태·결정 불일치 |
| Unproductive loops | 동일 실패를 반복하는 수정·실행, 매번 재발견하는 작업 절차, 원인 파악에 필요한 피드백의 부재 |

## Discovery Playbook

1. 탐색 범위와 목적을 정한다. 아키텍처·계약의 정본, 주요 실행·변경 경로, 개발 진입점, 기존 하네스를 파악한다.
2. 관련 휴리스틱과 안티패턴을 적용한다. 의존 관계, 상태·데이터 흐름, 정상·실패 경로, 타입·테스트·검사 설정, 작업 절차에서 구체적인 단서를 찾는다. 접근 가능한 변경 이력, 리뷰·교정 기록, 에이전트 실행 기록이 있으면 반복 실패와 작업 마찰을 함께 조사한다.
3. 단서를 계약과 실제 동작에 대조한다. 정상 사례, 의도된 예외, 기존 언어·도구의 보호를 확인하고 위반 또는 불필요한 작업을 허용하는 조건을 식별한다. 기록이 부족하면 반복성이나 원인을 추정으로 남긴다.
4. 개별 증상보다 공통 실패 유형과 발생 조건을 기준으로 후보를 통합한다. 기계적으로 보호하거나 지원할 수 있는 속성을 식별하고 남는 의미적 판단과 구분한다.
5. 공통 하네싱 원칙을 적용해 영향, 재발 가능성, 기대 절감 효과, 기존 보호와 예상 마찰을 비교한다. 가치가 낮거나 이미 해결된 후보는 제외한다. 모든 탐색 관점의 전수 조사나 최소 발견 건수를 요구하지 않는다.

## Result

후보별로 근거와 위치, 보호하거나 지원할 속성, 실패·작업 발생 조건, 기존 수단의 공백, 기대 효과와 주요 제약을 전달한다. 확인된 문제와 예방적 기회 및 미검증 가설을 구분하고 가치가 큰 후보를 우선한다. 유의미한 후보가 없으면 그렇게 보고한다.

탐색은 하네스 도입을 확정하거나 구체적인 메커니즘·강제 수준을 설계하거나 코드·하네스를 수정하는 작업으로 확대하지 않는다.
