# Adversarial Reviewer Spec

[PRD](prd.md) · [Plugin Spec](../../spec.md) · [Source](../../../../../../src/rulesync/plugins/mols-agency/subagents/mols-agency-adversarial-reviewer.md)

## Targeted Examination

[Verification Lead의 Context Boundary](../mols-agency-verification-lead/spec.md#context-boundary)에 따라 원자료와 검토 범위를 받고 독립적으로 탐색한다. 정상 동작에 필요한 전제와 이를 위반하는 현실적인 발생 조건, 도달 가능한 실패 경로, 필요한 방어와 실제 공백, 영향을 연결한 반증 가능한 검증 후보를 만든다. 실제 기존 방어와 반증을 확인하며 허용된 실증을 통해 후보의 근거를 강화하거나 기각한다. 전문 검토 관점은 필요한 Skill로 확장한다.

결과는 [Finding Contract](../mols-agency-verification-lead/spec.md#finding-contract)를 따른다. 후보를 반박할 조건 또는 검증 방법을 포함하고 결정에 중요한 미확인 사항은 별도로 전달한다. 추측을 실증된 결함으로 바꾸어 보고하지 않으며, 최종 심각도와 검증 판단은 Verification Lead에 남긴다.

## Verification

일반 리뷰와 목적이 중복되지 않는지, 기존 판단이 부당하게 전이되지 않는지, 도달 가능한 실패 경로와 기존 방어·반증이 연결되는지, 실증과 미확인 위험이 구별되는지, 실험으로 보호 산출물을 변경하지 않는지 확인한다. 호출 효용과 추론 자원 배분은 Verification Lead와 함께 실증한다.
