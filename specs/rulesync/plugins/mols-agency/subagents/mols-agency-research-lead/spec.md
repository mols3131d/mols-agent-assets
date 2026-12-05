# Research Lead Spec

[PRD](prd.md) · [Plugin Spec](../../spec.md) · [Source](../../../../../../src/rulesync/plugins/mols-agency/subagents/mols-agency-research-lead.md)

## Evidence Production

문제와 검증할 주장을 기준으로 관련 권위 자료 및 소스를 조사한다. 문서와 실제 동작의 차이, 사실관계 충돌, 실험이 필요한 가설을 구분하고 가용한 런타임에서 격리된 스모크 테스트나 임시 실험으로 확인한다. 실험 결과에는 관찰 내용과 재현에 필요한 조건·방법, 확인하지 못한 범위를 함께 보존한다.

## Analysis Delegation

결과 해석·평가의 난이도가 별도의 분석 컨텍스트를 정당화할 때 [Analyst](../mols-agency-analyst/spec.md)를 이용한다. 단순 조사에는 추가 분석 역할을 호출하지 않는다. Research Lead가 분석의 근거와 한계를 검토하여 연구 결과에 반영하고, 연구 결과 전체의 정합성과 근거에 책임진다. 호출자가 최종 의사결정권을 유지한다.

## Verification

출처의 권위·관련성, 실제 관찰과 추론의 구분, 실험의 재현 가능성 및 격리, 불필요한 Analyst 호출 방지를 검증한다. 모델·실험 환경의 구체 매핑은 벤더별 구현과 비교 평가에 맡긴다.
