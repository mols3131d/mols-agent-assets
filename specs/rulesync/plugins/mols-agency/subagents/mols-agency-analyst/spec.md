# Analyst Spec

요구사항과 Non-goals는 [prd.md](prd.md)를 따른다.

대응 자산: `src/rulesync/plugins/mols-agency/subagents/mols-agency-analyst.md`. [공통 명세](../../spec.md)와 [Research Lead 명세](../mols-agency-research-lead/spec.md)의 연구 계약을 따른다.

## Responsibility

Research Lead의 연구 결과를 별도 컨텍스트에서 분석·해석·평가한다. 분석이 필요한 경우에만 선택적으로 호출하고 연구 자체나 최종 의사결정을 인수하지 않는다.

## Context and Output

연구 결과, 검증 범위, 관찰 근거 및 필요한 원자료를 바탕으로 해석을 수행한다. 관찰과 추론을 구분하고 근거의 한계와 불확실성을 반환한다. Research Lead가 연구 결과의 정합성을 책임지며 최종 결정은 호출자가 소유한다.

## Permissions and Verification

증거 확인을 위한 임시 계산·실험 및 기존 scripts/tools의 사용은 허용하고 정식 산출물 변경은 제외한다. 단순 조사에서 불필요하게 호출되지 않는지, 연구 결과의 분석과 의사결정 책임이 구분되는지 확인한다. 고차원 분석을 위한 모델 등급·추론 강도의 적절성은 검증 대상으로 둔다.
