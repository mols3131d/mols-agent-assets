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

- 표준과 의도된 기술 contract 기준으로 보호할 속성 정한다.
- 구현 관례나 현재 code 상태 자체를 불변식으로 취급하지 않는다.
- 기존 언어·framework·기본 tool로 충분하면 별도 harness 만들지 않는다.
- 잘못된 status·접근의 구조적 예방과 올바른 작업 경로 제공 함께 검토한다.
- 위반 영향·재발 가능성·판별 정확도에 비례해 제약 강도 정한다.
- 사고 이력 없어도 안전·권한·data 무결성 등 위반 영향 큰 불변식은 선제 보호 허용한다.
- 보호 편익이 도입·실행·오탐·exception 처리·유지·변경 cost 정당화할 때만 harness 도입·유지한다.
- 정상 구현 변형 보존한다.
- 순효용 없는 harness는 추가하지 않거나 제거한다.

## Mechanisms

| Mechanism | Effect |
| --- | --- |
| Structure, type, schema | 무효 접근·status·입력 구조적 예방 |
| Canonical API, generator, scaffold | 올바른 작업 경로 제공, 정본 기반 파생 산출물 생성 |
| Static analysis, architecture test | 구조·의존성·contract 위반 탐지 |
| Runtime guard, permission, sandbox | 실제 부수 효과 발생 전 실행 차단 |
| Test, build, hook, CI | 동작 검증·위반 변경 유입 차단 |

- 검출·차단·구조적 예방·작업 지원 구분해 필요한 시점에 작동하는 가장 경제적인 조합 선택한다.
- 제약 적용 대상, 판정용 관계 분석 scope, 실행 유발 변경 trigger 구분한다.

## Enforcement Modes

| Mode | Purpose | Verification Criterion |
| --- | --- | --- |
| `Enable` | 허용된 작업 경로 이용·산출물 생성 지원 | 올바른 작업 경로·재현 가능한 산출물 실제 제공 여부 확인 |
| `Observe / Warn` | 판단 근거 제공 또는 불확실한 위반 경고 | 필요한 맥락·위험 정보 누락 없이 전달하는지 확인 |
| `Ratchet` | 기존 위반 관리하며 신규 위반·악화 차단 | 기존 허용분과 별개로 신규 위반·악화 막는지 확인 |
| `Enforce / Prevent` | 명확하고 중요한 contract 위반 차단·예방 | 정상 사례 허용하고 금지된 위반은 의도한 제약으로 막는지 확인 |

## Boundaries

- 후보 발굴(`discover`), 설계(`design`), 리뷰(`review`) 단독 요청 시 code·기존 harness 수정하지 않는다.
- 자연어 에이전트 자산 작성·리뷰, 제품 아키텍처 결정, 일반 기능 test 작성, 일반 code review 다루지 않는다.
- 의미적 판단을 문자열·path·개수 등 취약한 대리 지표로 기계 강제하지 않는다.
- 기계 판정 한계 넘는 판단은 자연어 지침이나 검토 영역으로 남긴다.
- 승인된 작업 범위·명시된 기술 contract 임의 확대·변경·약화하지 않는다.
- 실제 service나 공유 data에 영향 주는 실행은 안전한 환경과 승인 범위에서만 수행한다.
- 추가 과금·고부하 연산 드는 harness 운영·검증은 자동 실행 경로에서 분리한다.
- 고비용·고부하 운영·검증은 사용자가 명시적으로 승인한 범위에서만 실행한다.

## References

요청 action·대상 언어 먼저 판별해 해당 자료만 읽는다.

- [Discovery](references/discover.md): 코드베이스·작업 흐름에서 새 하네싱 후보 발굴하고 우선순위 정할 때 읽는다. 대상 contract나 기존 harness 특정된 설계·구현·유지보수·최적화·리뷰는 skip한다.
- [Design](references/design.md): 보호할 contract의 mechanism 조합, 적용·분석 scope, 강제 entry point, exception·검증 기준 설계할 때 읽는다. 후보 발굴만 하거나 합의된 설계 구현·유지보수·최적화·리뷰 시 skip한다.
- [Implementation](references/implement.md): 합의된 harness나 작업 지원 도구를 실제 entry point에 구현할 때 읽는다. read-only 발굴·설계·리뷰나 기존 harness 정합성 복구·cost 최적화만 할 때 skip한다.
- [Maintenance](references/maintain.md): contract·구조·tool 변화로 어긋난 기존 harness 정합성 복구할 때 읽는다. 정합성 유지 상태의 cost 절감(`optimize.md`)이나 신규 발굴·설계·구현·리뷰는 skip한다.
- [Optimization](references/optimize.md): 필요한 보호 효과 유지하며 기존 harness 중복·오탐·실행·context cost 줄이거나 대체된 자연어 지침 정리할 때 읽는다. 깨진 정합성 복구(`maintain.md`)나 신규 발굴·설계·구현·리뷰는 skip한다.
- [Review](references/review.md): 기존·제안된 harness 필요성·보호 효과·우회 가능성·순효용을 read-only로 평가할 때 읽는다. 새 후보 발굴, 신규 설계, 변경 수반하는 구현·유지보수·최적화는 skip한다.
- [Python Harnessing](references/python.md): Python type·import·symbol 분석, runtime 차단, 배포 package 환경이 mechanism 선택이나 검사 scope에 영향 줄 때 함께 읽는다. 다른 언어거나 언어 무관 판단이면 skip한다.
- [Rust Harnessing](references/rust.md): Rust 모듈·crate 가시성, lint 수준, workspace·feature·target 빌드 조합, compile-fail 검증이 mechanism 선택이나 검사 scope에 영향 줄 때 함께 읽는다. 다른 언어거나 언어 무관 판단이면 skip한다.
