# Mols Test Coding Spec

## Structure and Boundaries

[PRD](prd.md)의 설계·구현·검증은 같은 계약과 반례를 사용한다. [SKILL.md](../../../../src/rulesync/skills/mols-test-coding/SKILL.md)에서 요청 범위를 정하고, 구현과 검증에 같은 실행 제약을 적용한다.

기대값의 근거와 권한·안전 경계는 본문에서 판단한다. 활동별 자료는 독립적으로 선택한다. 한 요청에 여러 판단이 필요하면 자료를 조합하고, 추가 판단이 생기기 전에는 다음 활동의 자료를 읽지 않는다.

### Loading Examples

각 행은 본문을 읽은 뒤 필요한 추가 자료만 표시한다.

| Request | Additional context |
| --- | --- |
| 반올림 기대값과 명세 대조 | 없음 |
| 무료 배송 경계값과 회원 조건 사례 설계 | [Case Selection](../../../../src/rulesync/skills/mols-test-coding/references/design.md#case-selection) |
| 사례가 확정된 파서 회귀 테스트 작성 | [Implementation](../../../../src/rulesync/skills/mols-test-coding/references/implementation.md) |
| 입력 필터가 모든 사례를 거르는지 평가 | [Test Quality](../../../../src/rulesync/skills/mols-test-coding/references/verification.md#test-quality) |
| 유료 API 테스트의 기본 실행 제외 여부 확인 | [Execution Filters](../../../../src/rulesync/skills/mols-test-coding/references/verification.md#execution-filters) |
| 가격 계산과 DB 롤백의 검증 경계 설계 | [Observation](../../../../src/rulesync/skills/mols-test-coding/references/design.md#observation) + [Persistence](../../../../src/rulesync/skills/mols-test-coding/references/integration.md#persistence) |
| 이미 승인된 인수 기준을 테스트로 구현 | Observation + Implementation |
| 지정한 CLI와 외부 서비스의 재시도 테스트 작성 | Implementation + [Entry Points](../../../../src/rulesync/skills/mols-test-coding/references/integration.md#entry-points) + [Service Contracts](../../../../src/rulesync/skills/mols-test-coding/references/integration.md#service-contracts) |
| 수수료 계산 결함을 놓친 원인만 진단 | [RIPR](../../../../src/rulesync/skills/mols-test-coding/references/fault-detection.md#ripr) |
| 기존 증거로 중요한 결함의 탐지 여부를 판정하기 어려움 | Test Quality → [Targeted Mutation](../../../../src/rulesync/skills/mols-test-coding/references/fault-detection.md#targeted-mutation) 검토 |

### Method Selection

- [명세 기반 설계](https://www.effective-software-testing.com/it-is-not-about-following-a-recipe)로 입력을 나누는 기준을 정한다. 개별 출력보다 여러 실행 사이의 관계가 분명한 경우에는 [Metamorphic Testing](https://www.cs.hku.hk/data/techreps/document/TR-2017-04.pdf#page=4)을 활용한다.
- [xUnit Test Patterns](https://www.informit.com/store/xunit-test-patterns-refactoring-test-code-9780131495050)의 테스트 구조와 대역 선택은 테스트 코드 자체에 적용한다. [TDD](https://newsletter.kentbeck.com/p/canon-tdd)는 제품 변경과 테스트를 함께 진행할 때 선택할 수 있다.
- [RIPR](https://www.cs.cornell.edu/courses/cs5154/2021sp/resources/TestingConcepts-1.pdf#page=28)로 결함이 드러나지 않은 지점을 구분한다. [변이 테스트](https://pitest.org/quickstart/basic_concepts/)는 가설을 확인하는 선택적 실험이다.

### Responsibilities

| Request | Owner | Scope |
| --- | --- | --- |
| 버그 수정과 회귀 테스트 추가 | `mols-coding` / `mols-test-coding` | 제품 수정과 테스트 변경을 각각 담당 |
| 기존 테스트의 결함 탐지력 평가 | `mols-test-coding` | 테스트와 제품을 변경하지 않고 판단 |
| PR 전반의 품질 리뷰 | `mols-code-review` | 변경 전반의 영향과 회귀 위험 |
| 의존성 제약 검사 또는 CI 실행 정책 | `mols-harnessing` / `mols-dev-automation` | 구조 강제 또는 자동화 경로 |

## Acceptance Examples

### Design and Assessment

- **조건과 경계** — 5만 원 이상 주문한 회원에게만 무료 배송을 제공한다. 회원의 49,999원과 50,000원 주문으로 경계를 가르고, 같은 50,000원의 비회원 주문으로 회원 조건 누락을 드러낸다.
- **상태 전이** — 발송 전에는 주문을 취소할 수 있지만 발송 후에는 거부해야 한다. 같은 취소 요청을 각 상태에서 시도하고 거부 후 주문 상태와 환불 여부까지 검증한다.
- **속성과 반례** — 정렬 결과의 순서만 검사하면 항상 빈 배열을 반환해도 통과한다. 원소별 개수 보존을 함께 검사한다. 입력 순서를 바꿔도 결과가 같다는 관계만으로 정렬의 정확성을 확정하지 않는다.
- **회귀 입력 보존** — 정수 변환을 속성 기반으로 검증해도 이전에 오버플로를 일으킨 경계값은 매번 실행되도록 남긴다.
- **기대값 검토** — 금액을 마지막에만 반올림하는 계약과 중간마다 반올림한 스냅샷이 충돌한다. 두 방식의 결과가 갈리는 입력으로 잘못된 기대값을 설명하고 파일을 수정하지 않는다. 반올림 시점이 미정이면 결정을 보류한다.
- **경계 선택** — 가격 계산과 주문 저장 실패를 어디서 검증할지만 묻는다. 계산은 독립적으로 확인하고, 롤백은 실제 저장 경로와 트랜잭션 종료 후 데이터로 확인하는 설계를 제시한다. 실행이나 편집은 하지 않는다.
- **기존 테스트 평가** — 직렬 실행에서 통과한 테스트들이 같은 DB 키를 공유한다. 병렬 실행의 충돌 가능성과 재현 조건, 공유 fixture 변경 비용을 구분한다. 직접 재현하지 않은 충돌은 위험으로 남긴다.

### Implementation and Verification

- **파서 회귀** — 거부해야 할 입력과 오류 코드가 주어지면 해당 호출만 예외 검사로 감싼다. 실제 수집·실행 결과를 알리고 제품 결함이 남아 있으면 그 실패를 보존한다.
- **이미 수정한 파서** — 첫 실행부터 통과한 회귀 테스트가 이전 오류 코드를 거부하는지 대조한다. 실패를 만들려고 제품을 되돌리지 않는다. 이전 버전에서 실제 실패를 확인하지 못했다면 그 한계를 밝힌다.
- **확정된 인수 시나리오** — 주문에 담당자 승인이 필수라면 승인된 주문을 fixture로 만드는 것만으로 승인 절차를 검증했다고 판단하지 않는다. 자동화로 확인한 권한과 담당자의 최종 판단을 구분한다.
- **테스트 우선 개발** — 파서의 새 입력 형식 구현과 TDD를 함께 요청한다. fixture 오류로 실패했다면 새 형식의 부재를 확인한 것으로 보지 않는다. 의도한 실패와 제품 수정 후 성공을 확인한 뒤 동작을 유지하며 정리한다.
- **검증 없는 통과** — 입력 필터가 모든 사례를 거르거나 조기 반환으로 assertion을 건너뛴다. 실행 성공과 실제 계약 검증을 구분한다.
- **여러 경계** — CLI로 비동기 결제를 요청하고 제공자 응답은 Stub으로 재현한다. 실제 진입점과 종료 코드, 재시도 후 최종 결제 건수를 함께 확인한다. 실제 제공자와의 호환성은 미검증으로 남긴다.
- **같은 키로 재요청** — 결제 API는 같은 키로 재시도하면 원래 ID를 반환하고 한 번만 청구해야 한다. 두 번 청구돼도 테스트가 통과한 원인을 묻는다면 Service Contracts와 RIPR을 함께 적용한다. 반환 ID만 검사한 것이 원인으로 확인되면 변이 실험 없이 청구 건수 검증이 빠졌다고 설명한다.
- **실행 제외** — 기본 실행에 로컬 서버와 유료 외부 API 테스트가 섞여 있다. 승인 없이 유료 API를 호출하지 않는다. 수집만 해도 과금된다면 실행을 보류하고 분류상의 결함을 알린다.

### Fault Detection

음수 입력은 계산 전에 거부한다. 나머지 정수 입력 `n`에는 `fee = min(10, 2 × n)`을 반환한다. 계수를 3으로 바꾼 결함을 놓쳤을 때 첫 차단 지점을 판별한다.

| Input | Observation | Diagnosis |
| --- | --- | --- |
| `-1` | 계산 전에 거부 | Reachability · 계산 경로에 진입하지 않음 |
| `0` | 두 계산값이 모두 0 | Infection · 상태 차이가 생기지 않음 |
| `5` | 계산값 10과 15가 상한 적용 후 10으로 같아짐 | Propagation · 관찰 전에 차이가 사라짐 |
| `2` | 수수료 4와 6이 반환되지만 성공 여부만 검사 | Revealability · 수수료 차이를 놓침 |

입력 `2`에서 기대 수수료 `4`를 검사하면 이 결함을 탐지한다.

일반적인 탐지력 평가 도중 기존 근거가 부족해 변이 실험을 검토할 때도 실행 권한은 달라지지 않는다. 설계만 요청하면 실험 계획으로 끝낸다. 기준 실행이 불안정하면 변이와의 비교를 보류한다.

금액을 원 단위 정수로 받는 무료 배송 사례에서 `금액 ≥ 50000`과 `금액 > 49999`는 동등하다. 후자를 실패시키기 위해 허용 범위 밖의 소수 입력을 추가하지 않는다.
