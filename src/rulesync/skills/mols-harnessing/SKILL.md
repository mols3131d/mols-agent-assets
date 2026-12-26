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

- 표준과 의도한 기술 계약에 따라 보호할 속성을 정한다.
- 구현 관례나 현재 코드 자체를 불변식으로 보지 않는다.
- 기존 언어·프레임워크·기본 도구로 충분하면 하네스를 추가하지 않는다.
- 잘못된 상태·접근의 구조적 예방과 올바른 작업 경로 제공을 함께 검토한다.
- 위반 영향·재발 가능성·판별 정확도에 비례해 제약 강도를 정한다.
- 안전·권한·데이터 무결성 등 위반 영향이 큰 불변식은 사고 이력 없이도 미리 보호할 수 있다.
- 보호 편익이 도입·실행·오탐·예외 처리·유지·변경 비용을 정당화할 때만 하네스를 도입·유지한다.
- 정상적인 구현 변형은 허용한다.
- 순효용이 없으면 추가하지 않거나 제거한다.

## Mechanisms

| Mechanism | Effect |
| --- | --- |
| Structure, type, schema | 잘못된 접근·상태·입력의 구조적 예방 |
| Canonical API, generator, scaffold | 올바른 작업 경로 제공, 정본 기반 파생 산출물 생성 |
| Static analysis, architecture test | 구조·의존성·계약 위반 검출 |
| Runtime guard, permission, sandbox | 실제 부수 효과 발생 전 실행 차단 |
| Test, build, hook, CI | 동작 검증·위반 변경 유입 차단 |

- 검출·차단·구조적 예방·작업 지원을 구분한다. 제때 작동하는 가장 경제적인 조합을 고른다.
- 제약 대상, 판정용 관계 분석 범위, 실행을 유발하는 변경을 구분한다.

## Enforcement Modes

| Mode | Purpose | Verification Criterion |
| --- | --- | --- |
| `Enable` | 허용 경로 이용·산출물 생성 지원 | 올바른 경로와 재현 가능한 산출물을 실제로 제공하는가? |
| `Observe / Warn` | 판단 근거 제공 또는 불확실한 위반 경고 | 필요한 맥락과 위험을 빠짐없이 알리는가? |
| `Ratchet` | 기존 위반 관리, 신규 위반·악화 차단 | 기존 허용분과 별개로 신규 위반·악화를 막는가? |
| `Enforce / Prevent` | 명확하고 중요한 계약 위반 차단·예방 | 정상 사례는 허용하고 위반은 의도한 제약으로 막는가? |

## Boundaries

- 후보 발굴(`discover`), 설계(`design`), 리뷰(`review`) 단독 요청 시 코드·기존 하네스를 수정하지 않는다.
- 자연어 에이전트 자산 작성·리뷰, 제품 아키텍처 결정, 일반 기능 테스트 작성, 일반 코드 리뷰는 다루지 않는다.
- 의미적 판단을 문자열·경로·개수 등 취약한 대리 지표로 기계적으로 강제하지 않는다.
- 기계로 판정할 수 없는 부분은 자연어 지침이나 검토에 맡긴다.
- 승인된 작업 범위와 명시된 기술 계약을 임의로 확대·변경·약화하지 않는다.
- 실제 서비스나 공유 데이터에 영향이 있으면 안전한 환경과 승인 범위에서만 실행한다.
- 추가 과금·고부하 연산이 드는 운영·검증은 자동 실행에서 분리한다.
- 고비용·고부하 운영·검증은 사용자가 명시적으로 승인한 범위에서만 실행한다.

## References

요청한 활동과 대상 언어를 먼저 확인한다. 해당 활동 자료만 읽는다. 언어 특성이 메커니즘 선택이나 검사 범위에 영향을 줄 때만 해당 언어 자료도 읽는다.

- [Discovery](references/discover.md): 코드베이스·작업 흐름에서 새 후보 발굴과 우선순위 결정. 계약이나 하네스가 정해진 다른 활동은 제외
- [Design](references/design.md): 계약을 보호할 메커니즘 조합, 적용·분석 범위, 강제 진입점, 예외·검증 기준 설계. 발굴 단독 요청과 합의된 설계의 구현·유지보수·최적화·리뷰는 제외
- [Implementation](references/implement.md): 합의한 하네스나 작업 지원 도구를 실제 진입점에 구현. 읽기 전용 작업과 정합성 복구·비용 최적화만 하는 작업은 제외
- [Maintenance](references/maintain.md): 계약·구조·도구 변화로 어긋난 하네스의 정합성 복구. 정합성을 유지한 비용 절감(`optimize.md`)은 제외
- [Optimization](references/optimize.md): 보호를 유지하며 기존 하네스의 중복·오탐과 실행·컨텍스트 비용 감축 또는 대체된 자연어 지침 정리. 정합성 복구(`maintain.md`)는 제외
- [Review](references/review.md): 기존 또는 제안된 하네스의 필요성·보호 효과·우회 가능성·순효용을 읽기 전용으로 평가
- [Python Harnessing](references/python.md): Python type·import·symbol 분석, runtime 차단, 배포 package 환경
- [Rust Harnessing](references/rust.md): Rust 모듈·crate 가시성, lint 수준, workspace·feature·target 빌드 조합, compile-fail 검증
