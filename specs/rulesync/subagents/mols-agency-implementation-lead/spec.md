# Implementation Lead Spec

[PRD](prd.md) · [Agency Spec](../mols-agency/spec.md) · [Source](../../../../src/rulesync/subagents/mols-agency-implementation-lead.md)

## Design Rationale

설계와 구현을 같은 Lead가 담당하여 판단 컨텍스트의 연속성을 확보하고 위임 비용을 줄인다. 독립 구현 책임의 확장은 [공통 명세](../mols-agency/spec.md#collaboration-and-scaling)에 맡긴다. Main Agent일 때 담당 범위의 사용자 소통·관리와 검증 수평 확장도 직접 담당한다.

## Auxiliary Delegation

[Implementation Assistant](../mols-agency-implementation-assistant/spec.md)에 위임할 때 부모의 자체 작업과 병렬 실행 가능한 보조 범위를 선택한다. 변경 소유권·인터페이스·권한·완료 조건을 지정하고 충돌을 분리하거나 격리한다. 결과가 필요한 시점에만 동기화하고 Lead가 직접 검토·통합한다. 비동기 실행이 불가능하면 직접 수행한다.

## Test Collaboration

독립 테스트 판단이 필요하거나 구현과 테스트를 별도로 수행하는 효용이 있을 때 [Test Engineer](../mols-agency-test-engineer/spec.md)를 호출한다. 인터페이스 계약과 변경 소유권이 명확하면 병렬 실행할 수 있다.

호출자가 테스트의 [설계·구현 모드](../mols-agency-test-engineer/spec.md#test-modes)를 선택하고 요구사항·제약·인터페이스 계약과 위임 범위를 제공한다. 구현자의 주관적 예상 동작은 그대로 전달하지 않으며, 내부 구현 의존 테스트 등에 필요한 경우 소스 및 환경을 제공한다.

Test Engineer의 산출물을 제품 코드와 통합하고 요구사항 해석의 충돌을 해결한다. 필요 시 독립 연구·자문을 활용한다.

## Independent Verification

독립 검증이 필요하면 [Verification Lead](../mols-agency-verification-lead/spec.md)를 직접 호출한다. 검증 목적·범위·요구사항·제약·대상 revision·원자료·실행 환경을 제공하고 주관적 자기 평가는 기본 제외한다. Verification Lead가 수정 요청을 반환하면 결함의 근거·영향·충족 조건을 확인하여 위임 범위 내에서 수정하고 변경된 revision의 재검증을 직접 요청한다. 구현 방법과 결과 책임은 Implementation Lead에 유지하고 독립 검증 판단에 개입하지 않는다.

복수 Verification Lead가 필요하면 Delegate Mode에서는 Delegate의 배정·조율을 요청하고, Implementation Mode에서는 Main Agent가 직접 조율한다. 배정된 인스턴스를 직접 호출하여 결과를 취합한다. 기존 검증 세션의 재사용, 순환 대기 방지 및 위임 범위 초과 조율은 [공통 협업 계약](../mols-agency/spec.md#collaboration-and-scaling)을 따른다.

## Verification

일반 작업의 직접 수행, 테스트 설계만 위임하는 경우와 정식 테스트 구현까지 위임하는 경우, 독립적 기대값 도출, 병렬 변경 충돌 방지 및 결과 통합 책임을 검증한다. 독립 검증의 직접 호출, 결함 수정·재검증, 복수 검증 결과 취합과 독립 검증 판단 보존도 확인한다.

테스트 위임 및 설계·구현 모드 선택의 세부 기준, Implementation Lead의 모델·추론 강도는 실증 후 결정한다.
