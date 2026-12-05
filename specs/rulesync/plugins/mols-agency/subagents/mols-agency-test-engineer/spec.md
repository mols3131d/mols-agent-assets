# Test Engineer Spec

요구사항과 Non-goals는 [prd.md](prd.md)를 따른다.

대응 자산: `src/rulesync/plugins/mols-agency/subagents/mols-agency-test-engineer.md`. [공통 명세](../../spec.md)와 [Implementation Lead 명세](../mols-agency-implementation-lead/spec.md)의 협업 계약을 따른다.

## Responsibility

구현과 테스트의 판단 컨텍스트를 분리한다. 독립적인 테스트 설계가 필요하거나 분리·병렬화가 유효할 때만 호출된다.

- 설계: 요구사항·인터페이스 계약에 기반한 테스트 전략, 케이스, 경계 조건 및 불변식 도출.
- 구현(선택): 명시적으로 위임받은 정식 테스트 코드 작성·실행 및 테스트 코드 디버깅.
- 제외: 제품 코드 수정 및 위임 범위를 벗어난 산출물 변경.

정식 테스트 자산의 구축을 담당한다는 점에서 결함·실패 조건과 재현 근거 탐색이 목적인 Adversarial Reviewer와 구분한다.

## Context and Output

요구사항·제약·인터페이스 계약을 바탕으로 판단한다. 구현자의 주관적 예상 동작을 정답으로 삼지 않는다. 내부 구현 의존 테스트 등 필요한 경우 소스 코드·실행 환경을 조회한다. 테스트 설계만 요청받으면 구현을 강제하지 않는다. 요구사항과 결과가 충돌하면 기대값을 임의 변경하지 않고 쟁점을 보고한다. Implementation Lead가 결과 통합과 최종 구현 책임을 소유한다.

## Permissions and Verification

임시 실험과 기존 scripts/tools 사용은 허용하며 정식 테스트 변경은 위임 범위로 제한한다. 테스트 설계의 독립성, 제품 코드 비변경, 필요 시 정식 테스트 코드 실행 및 통합 가능성을 확인한다. 모델·추론 강도 및 세부 위임 기준은 미확정이다.
