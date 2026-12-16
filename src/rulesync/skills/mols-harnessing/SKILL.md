---
name: mols-harnessing
description: >-
  Discovering, designing, implementing, maintaining, optimizing, or reviewing
  mechanical harnesses that enforce contracts or enable paved paths. Not for
  natural-language agent assets, product architecture decisions, general
  testing, or general code review.
targets: ["*"]
---

## Principles

- 표준과 의도된 기술 contract를 기준으로 보호할 속성을 정한다.
- 단순 구현 관례나 현재 code 상태를 그 자체로 불변식으로 취급하지 않는다.
- 기존 언어·framework·기본 tool로 충분하면 별도 harness를 만들지 않는다.
- 잘못된 status·접근의 구조적 예방과 올바른 작업 경로 제공을 함께 검토한다.
- 위반 영향, 재발 가능성, 판별 정확도에 비례해 제약 강도를 선택한다.
- 사고 이력이 없더라도 안전·권한·data 무결성처럼 위반 영향이 큰 불변식은 선제 보호를 허용한다.
- 보호 편익이 도입·실행·오탐·exception 처리·유지·변경 cost를 정당화할 때만 harness를 도입하거나 유지한다.
- 정상적인 구현 변형을 보존한다.
- 순효용이 없는 harness는 추가하지 않거나 제거한다.

## Mechanisms

| Mechanism | Effect |
| --- | --- |
| Structure, type, schema | 유효하지 않은 접근·status·입력을 구조적으로 예방 |
| Canonical API, generator, scaffold | 올바른 작업 경로 제공, 정본 기반 파생 산출물 생성 |
| Static analysis, architecture test | 구조·의존성·contract 위반 탐지 |
| Runtime guard, permission, sandbox | 실제 부수 효과 이전의 실행 차단 |
| Test, build, hook, CI | 동작 검증과 위반 변경 유입 차단 |

- 검출, 차단, 구조적 예방, 작업 지원을 구분해 필요한 시점에 작동하는 가장 경제적인 조합을 선택한다.
- 제약 적용 대상, 판정에 필요한 관계 분석 scope, 실행을 유발하는 변경 trigger를 구분한다.

## Enforcement Modes

| Mode | Purpose | Verification Criterion |
| --- | --- | --- |
| `Enable` | 허용된 작업 경로와 산출물 생성을 쉽게 제공 | 올바른 작업 경로와 재현 가능한 산출물을 실제로 제공하는지 확인 |
| `Observe / Warn` | 판단 근거 제공 또는 불확실한 위반 경고 | 필요한 맥락과 위험 정보를 누락 없이 전달하는지 확인 |
| `Ratchet` | 기존 위반을 관리하며 신규 위반·악화 차단 | 기존 허용분과 별개로 신규 위반과 악화를 막는지 확인 |
| `Enforce / Prevent` | 명확하고 중요한 contract 위반 차단·예방 | 정상 사례는 허용하고 금지된 위반은 의도한 제약으로 막는지 확인 |

## Boundaries

- 후보 발굴(`discover`), 설계(`design`), 리뷰(`review`) 단독 요청에서는 code와 기존 harness를 수정하지 않는다.
- 자연어 에이전트 자산 작성·리뷰, 제품 아키텍처 결정, 일반 기능 test 작성, 일반 code review는 다루지 않는다.
- 의미적 판단을 문자열·path·개수 같은 취약한 대리 지표로 기계 강제하지 않는다.
- 기계적 판정의 한계를 넘어서는 판단은 자연어 지침이나 검토 영역으로 남긴다.
- 승인된 작업 범위와 명시된 기술 contract를 임의로 확대·변경하거나 약화하지 않는다.
- 실제 service나 공유 data에 영향을 주는 실행은 안전한 환경과 승인된 범위에서만 수행한다.
- 추가 과금·고부하 연산이 드는 harness 운영과 검증은 자동 실행 경로에서 분리한다.
- 고비용·고부하 운영과 검증은 사용자의 명시적 승인을 받은 범위에서만 실행한다.

## References

요청된 action과 대상 언어를 먼저 판별해 해당하는 자료만 선택해 읽는다.

- [Discovery](references/discover.md): 코드베이스나 작업 흐름에서 새 하네싱 후보를 발굴하고 우선순위를 정할 때 읽는다. 대상 contract나 기존 harness가 이미 특정된 설계·구현·유지보수·최적화·리뷰에서는 skip한다.
- [Design](references/design.md): 보호할 contract에 대해 mechanism 조합, 적용·분석 scope, 강제 entry point, exception·검증 기준을 설계할 때 읽는다. 후보 발굴만 하거나 합의된 설계를 구현·유지보수·최적화·리뷰할 때는 skip한다.
- [Implementation](references/implement.md): 합의된 harness나 작업 지원 도구를 실제 entry point에 구현할 때 읽는다. read-only 발굴·설계·리뷰나 기존 harness의 정합성 복구·cost 최적화만 수행할 때는 skip한다.
- [Maintenance](references/maintain.md): contract·구조·tool 변화로 어긋난 기존 harness의 정합성을 복구할 때 읽는다. 정합성이 유지된 상태의 cost 절감(`optimize.md`)이나 신규 발굴·설계·구현·리뷰에서는 skip한다.
- [Optimization](references/optimize.md): 필요한 보호 효과를 유지하면서 기존 harness의 중복·오탐·실행·context cost를 줄이거나 대체된 자연어 지침을 정리할 때 읽는다. 깨진 정합성 복구(`maintain.md`)나 신규 발굴·설계·구현·리뷰에서는 skip한다.
- [Review](references/review.md): 기존 또는 제안된 harness의 필요성, 보호 효과, 우회 가능성, 순효용을 read-only로 평가할 때 읽는다. 새 후보 발굴, 신규 설계, 변경을 수행하는 구현·유지보수·최적화에서는 skip한다.
- [Python Harnessing](references/python.md): Python 대상에서 type·import·symbol 분석, runtime 차단, 배포 package 환경이 mechanism 선택이나 검사 scope에 영향을 줄 때 함께 읽는다. 다른 언어이거나 언어 무관 판단이면 skip한다.
- [Rust Harnessing](references/rust.md): Rust 대상에서 모듈·crate 가시성, lint 수준, workspace·feature·target 빌드 조합, compile-fail 검증이 mechanism 선택이나 검사 scope에 영향을 줄 때 함께 읽는다. 다른 언어이거나 언어 무관 판단이면 skip한다.
