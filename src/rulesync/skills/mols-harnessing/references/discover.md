# Harnessing Discovery

## Heuristics

- Unprotected invariants: 아키텍처 경계, 의존성 방향, 공개 API, data·status·권한 contract 등 위반 cost 큰 속성 중 구조·검증으로 보장되지 않는 지점 찾는다.
- Enforceable prose: 자연어 지침, 리뷰 관례, 수동 checklist에서 기계 판정 가능한 명확한 조건·정형 작업 찾는다.
- Invalid paths: 잘못된 status·입력·접근·호출 순서를 쉽게 허용하거나 error 발생 후에야 드러내는 경로 찾는다.
- Correct-work friction: 정본, 사용 가능 API, 관련 contract, 실행 방법 찾기 어렵거나 올바른 작업에 반복 탐색·판단 필요한 지점 찾는다.
- Mechanical repetition: 보일러플레이트, 파생 산출물 생성·동기화, 환경 준비, 반복 검증에서 자동화 기회 찾는다.
- Feedback and coverage gaps: 기존 보호 밖 변경·실행 경로, 늦은 피드백, 원인·조치 방향 불명확한 진단 찾는다.

## Agent Anti-Patterns

안티패턴 표 징후는 탐색 단서로만 사용한다. 실제 언어·tool 의미와 contract 대조 전 위반·에이전트 결함 확정 증거로 취급하지 않는다.

| Anti-Pattern | Discovery Signals |
| --- | --- |
| Contract guessing | 실제 API·schema·설정과 불일치하는 호출, 추정한 data 형태, 미확인 버전 동작 의존 |
| Boundary erosion | 내부 구현 직접 접근, 의존성 방향 위반, 정규 entry point·공통 정책 우회 경로 |
| Duplicate implementation | 기존 기능·유틸리티·도메인 규칙 재구현, 복수 정본, 반복 변환·검증 로직 |
| Accidental complexity | 실질 책임 없는 wrapper, 근거 없는 option·추상화·호환 계층, 국소 변경 불필요 확산 |
| Type and contract weakening | 과도하게 넓은 type, 근거 없는 단언·검사 억제, 무효 status 허용하는 제약 완화 |
| Failure masking | 실패를 성공·빈 값으로 덮는 fallback, 원인 숨기는 예외 처리, 실패 조건 방치하는 재시도 |
| Superficial fixes | 증상별 특수 분기, 하드코딩된 결과, 실제 동작 경로에 남은 임시 구현, 동일 원인 반복 교정 |
| Verification degradation | 검증 약화·삭제·누락, 실제 contract와 분리된 mock·assertion, 의도치 않은 검사 설정 완화 |
| Premature completion | 일부 검사 통과를 전체 contract 충족으로 간주, 실제 실행 경로 미검증, 완료 보고·관측 결과 불일치 |
| Context and execution drift | 낡은 문서·가정 기반 변경, 잘못된 환경·path에서 작업, 세션 간 status·결정 불일치 |
| Unproductive loops | 동일 실패 반복하는 수정·실행, 매번 재발견하는 작업 절차, 원인 파악에 필요한 피드백 부재 |

## Steps

1. 탐색 scope·목적 정한다.
2. 아키텍처·contract 정본, 주요 실행·변경 경로, 개발 entry point, 기존 harness 파악한다.
3. 관련 heuristic·안티패턴 단서를 의존 관계, status·data 흐름, 정상·실패 경로, type·test·lint 설정, 작업 절차에 대입한다.
4. 접근 가능한 변경 이력, 리뷰·교정 기록, 에이전트 실행 기록 있으면 반복 실패·작업 마찰 함께 조사한다.
5. 단서를 실제 contract·동작과 대조해 정상 사례, 의도된 exception, 기존 언어·tool 보호 범위 확인한다. 기록 부족 시 반복성·원인은 추정으로 남긴다.
6. 개별 증상 대신 공통 실패 유형·발생 조건별로 후보 통합하고, 기계적으로 다룰 속성과 남는 의미적 판단 분리한다.
7. 영향, 재발 가능성, 기대 절감 효과, 기존 보호, 예상 마찰 비교해 가치 낮거나 이미 해결된 후보 제외한다. 모든 관점 전수 조사·최소 발견 건수 요구하지 않는다.
8. 후보별 근거·위치, 대상 속성, 발생 조건, 기존 보호 공백, 기대 효과, 주요 제약을 가치 순으로 보고한다. 확인된 문제, 예방적 기회, 미검증 가설 구분하고, 유의미한 후보 없으면 후보 없음으로 보고한다.

## Boundaries

- 설계·구현 함께 요청되지 않았다면 후보 보고에서 멈춘다.
- 단독 발굴 요청에서 harness 도입 확정하거나 구체적 mechanism·강제 mode 설계, code·harness 수정으로 확대하지 않는다.
