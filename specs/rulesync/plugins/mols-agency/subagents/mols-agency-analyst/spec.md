# Analyst Spec

[PRD](prd.md) · [Plugin Spec](../../spec.md) · [Source](../../../../../../src/rulesync/plugins/mols-agency/subagents/mols-agency-analyst.md)

## Analysis Contract

[Research Lead](../mols-agency-research-lead/spec.md)의 연구 결과, 관찰 근거, 검증 범위와 필요한 원자료를 분석 입력으로 받는다. 관찰 결과에서 도출 가능한 해석과 추가 가정이 필요한 해석을 구별하고, 결론을 바꿀 수 있는 불확실성을 반환한다.

## Verification

해석이 실제 연구 근거에 연결되는지, 근거 부족을 결론으로 포장하지 않는지 검증한다. 복잡한 분석에 별도 모델·추론 자원을 배분하는 비용 대비 이점은 Research Lead의 직접 분석과 비교한다.
