---
name: mols-harnessing
description: >-
  Choose proportionate mechanical harnessing for software design and agent workflows.
  Shared criteria for preventing violations, enabling correct work, and balancing enforcement value against lifecycle cost. Use with activity-specific harnessing skills; not for general agent-asset authoring.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Mols Harnessing

## Goal

중요한 계약과 불변식을 보호하면서 올바른 작업 경로를 쉽게 만든다. 구조·타입·도구·검증을 활용해 반복 실수와 컨텍스트·재작업 비용을 줄인다.

## Principles

- 표준과 의도된 기술 계약을 기준으로 보호할 속성을 정한다. 구현 관례나 현재 코드의 상태를 그 자체로 불변식으로 취급하지 않는다.
- 구조적으로 잘못된 상태나 접근을 예방하거나 올바른 경로를 제공하는 수단을 고려한다. 기존 언어·프레임워크·도구로 충분하면 별도 하네스를 만들지 않는다.
- 영향·재발 가능성·판별 정확도에 비례하는 제약을 선택한다. 사고 이력이 없더라도 안전·권한·데이터 무결성처럼 영향이 큰 불변식은 보호할 수 있다.
- 편익과 도입·실행·오탐·예외 처리·유지·변경 비용을 비교한다. 정상적인 변형을 보존하고 불필요한 하네스는 추가하지 않거나 제거한다.

## Boundaries

- 의미적 판단을 문자열·경로·개수 같은 취약한 대리 지표로 강제하지 않는다. 기계적 판정의 한계와 자연어 판단이 필요한 부분을 구분한다.
- 하네싱은 제품이나 실행 환경의 변경 권한을 확대하지 않는다. 명시된 계약과 승인된 범위를 벗어나는 제약 변경은 별도로 판단한다.
- 실제 서비스·공유 데이터에 영향을 주는 작업은 안전한 환경과 승인된 실행 범위에서만 수행한다. 추가 과금·고성능·고부하 연산을 요구하는 하네스 운영과 검증은 자동 실행 경로에서 분리하고, 사용자에게 명시적으로 승인받은 범위에서만 실행한다.

## Mechanism Selection

| Mechanism | Suitable For |
| --- | --- |
| Structure, type, schema | 유효하지 않은 접근·상태·입력의 예방 |
| Canonical API, generator, scaffold | 올바른 작업 경로 제공, 파생 산출물 생성 |
| Static analysis, architecture tests | 구조·의존성·계약의 위반 탐지 |
| Runtime guard, permission, sandbox | 실제 부수 효과 이전의 실행 차단 |
| Tests, build, hook, CI | 동작 검증과 변경 유입 차단 |

검출, 차단, 구조적 예방은 서로 다른 효과다. 적용 범위와 검사 실행·관계 분석 범위를 구분하고, 차단이 필요한 시점에 실제로 제약이 작동하는 수단을 선택한다.

## Enforcement Modes

- Enable: 허용된 작업 경로를 쉽게 제공한다.
- Observe / Warn: 판단에 필요한 근거를 제공하거나 불확실한 위반을 경고한다.
- Ratchet: 기존 위반을 관리하며 새 위반이나 악화를 방지한다.
- Enforce / Prevent: 명확하고 중요한 계약 위반을 차단하거나 구조적으로 예방한다.

고정된 수단의 우선순위보다 필요한 효과를 만족하는 가장 경제적인 조합을 선택한다. 의도한 효과에 맞춰 검증한다. 지원형 도구는 올바른 작업·산출물을 제공하는지, 관찰·경고형은 필요한 정보를 전달하는지, 차단·예방형은 정상 사례를 허용하고 금지된 위반을 막는지 확인한다.
