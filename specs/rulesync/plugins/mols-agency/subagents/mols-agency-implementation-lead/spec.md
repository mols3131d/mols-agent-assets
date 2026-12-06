# Implementation Lead Spec

[PRD](prd.md) · [Plugin Spec](../../spec.md) · [Source](../../../../../../src/rulesync/plugins/mols-agency/subagents/mols-agency-implementation-lead.md)

## Design Rationale

설계와 구현을 같은 Lead가 담당하여 판단 컨텍스트의 연속성을 확보하고 위임 비용을 줄인다. 동일 역할의 확장은 [공통 명세](../../spec.md#horizontal-scaling)에 맡긴다.

## Test Collaboration

독립 테스트 판단이 필요하거나 구현과 테스트를 별도로 수행하는 효용이 있을 때 [Test Engineer](../mols-agency-test-engineer/spec.md)를 호출한다. 인터페이스 계약과 변경 소유권이 명확하면 병렬 실행할 수 있다.

호출자가 테스트의 [설계·구현 모드](../mols-agency-test-engineer/spec.md#test-modes)를 선택하고 요구사항·제약·인터페이스 계약과 위임 범위를 제공한다. 구현자의 주관적 예상 동작은 그대로 전달하지 않으며, 내부 구현 의존 테스트 등에 필요한 경우 소스 및 환경을 제공한다.

Test Engineer의 산출물을 제품 코드와 통합하고 요구사항 해석의 충돌을 해결한다. 최종 독립 검증은 [Verification Lead](../mols-agency-verification-lead/spec.md)에 연결한다. 필요 시 독립 연구·자문을 활용한다.

## Verification

일반 작업의 직접 수행, 테스트 설계만 위임하는 경우와 정식 테스트 구현까지 위임하는 경우, 독립적 기대값 도출, 병렬 변경 충돌 방지 및 결과 통합 책임을 검증한다.

테스트 위임 및 설계·구현 모드 선택의 세부 기준, Implementation Lead의 모델·추론 강도는 실증 후 결정한다.
