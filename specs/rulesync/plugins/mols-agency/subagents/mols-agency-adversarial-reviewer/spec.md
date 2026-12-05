# Adversarial Reviewer Spec

[PRD](prd.md) · [Plugin Spec](../../spec.md) · [Source](../../../../../../src/rulesync/plugins/mols-agency/subagents/mols-agency-adversarial-reviewer.md)

## Targeted Examination

[Verification Lead의 Context Boundary](../mols-agency-verification-lead/spec.md#context-boundary)에 따라 원자료와 검토 범위를 받고 독립적으로 탐색한다. 위험·쟁점에 해당하는 가설을 우선 검토하고, 실제 실패 조건·반례를 구별할 수 있는 재현 방법을 선택한다. 전문 검토 관점은 필요한 Skill로 확장한다.

결과는 [Finding Contract](../mols-agency-verification-lead/spec.md#finding-contract)를 따른다. 추측을 실증된 결함으로 바꾸어 보고하지 않으며, 최종 심각도 및 검증 판단을 호출자가 평가할 수 있게 근거를 제공한다.

## Verification

일반 리뷰와 목적이 중복되지 않는지, 구현자의 판단이 부당하게 전이되지 않는지, 실증과 미확인 위험이 구별되는지, 실험으로 보호 산출물을 변경하지 않는지 확인한다. 호출 효용과 추론 자원 배분은 Verification Lead와 함께 실증한다.
