---
name: mols-test-coding
description: >-
  Design, write, improve, or assess automated tests for software behavior.
  Use for regression tests, case selection, test boundaries, oracles, assertions,
  fixtures, mocks, flaky tests, and missed defects. Includes property-based
  tests, mutation testing, and test work during TDD or other code changes.
  Skip testing theory, run-only requests, runner troubleshooting, CI policy,
  architecture enforcement, general code review, product fixes alone, and
  agent or LLM evaluation.
targets: ["*"]
---

## Scope

- 설계·검증만 요청받으면 제품·테스트 원본을 바꾸지 않는다. 설계만 할 때는 실행 없이 보호할 동작·입력·관찰 지점·기대값을 제시한다.
- 테스트 변경은 허용된 테스트 코드·fixture·하네스로 한정한다. 제품 결함을 찾아도 제품 수정으로 확대하지 않는다.
- 기대값은 명세·확정 사례·독립 계산이나 불변식에서 구한다. 대상 계산을 복제하거나 현재 출력을 정답으로 삼지 않는다.
- 명세와 기대값이 다르면 결과가 갈리는 입력을 찾는다. 근거가 없거나 상충하면 가능한 해석과 필요한 결정을 밝히고 확정을 보류한다.
- 대역은 실제 의존성 계약을 지키되 검증할 상호작용은 대체하지 않는다.
- 통과를 위해 검증을 약화하거나 재시도로 실패를 숨기지 않는다.
- 구현·검증 후 실행 결과·미검증 범위·잔여 위험을 구분한다. 실행하지 못했다면 이유와 재현법을 남긴다.

## Execution Safety

- 수집 전 환경·비용·자원 사용을 확인한다. 안전 범위가 불명확하거나 제외한 테스트도 수집·초기화 중 과금이나 외부 부수 효과를 일으키면 수집부터 보류한다.
- 과금·고부하 테스트는 기본 실행·CI·훅·정기 작업에서 뺀다. 사용자가 명시적으로 승인한 범위에서만 따로 실행한다.
- 실제 서비스·공유 데이터에 영향을 주면 명시적으로 허용된 안전 환경에서만 실행한다.
- 임시 변이·실패 유도는 허용된 격리 환경에서만 수행하고 즉시 원복한다.

## References

명세와 기대값만 대조하면 생략한다. 추가 판단별로 해당 자료·섹션만 읽고 조합한다.

- [Case Selection](references/design.md#case-selection) — 입력·시나리오 선택, 누락 평가
- [Observation](references/design.md#observation) — 관찰 경계, 인수 기준, 확정 인수 시나리오 구현·검증
- [Implementation](references/implementation.md) — 테스트 작성·수정
- [Test Quality](references/verification.md#test-quality) — 탐지력·재현성·유지 비용 평가
- [Execution Filters](references/verification.md#execution-filters) — 실행 조건별 분류·제외 점검

실제 연결이 결과를 좌우하면 [진입점과 컴포넌트 연결](references/integration.md#entry-points), [저장과 트랜잭션](references/integration.md#persistence), [서비스 계약과 비동기 처리](references/integration.md#service-contracts) 중 관련 경계만 확인한다.

- [RIPR](references/fault-detection.md#ripr) — 특정 결함을 놓친 원인 추적
- [Targeted Mutation](references/fault-detection.md#targeted-mutation) — 변이 검증 요청 또는 기존 근거로 중요 결함 탐지가 불확실해 실험이 판단을 바꿀 수 있는 경우
