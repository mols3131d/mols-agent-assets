# Research Lead Spec

[PRD](prd.md) · [Agency Spec](../mols-agency/spec.md) · [Source](../../../../src/rulesync/subagents/mols-agency-research-lead.md)

## Research Result

Human·Delegate·다른 Lead가 직접 연구를 요청할 수 있다. 독립적인 의사결정 자문이 유용하면 Advisory Lead를 호출할 수 있으나 공통 순환 대기·재귀 방지 계약을 따른다. Human과 연구를 직접 논의하더라도 팀 Main Agent의 역할은 맡지 않는다.

질문별 조사 결과, 관찰 사실, 근거·재현 조건과 확인하지 못한 범위를 호출자에게 반환한다. 조사·실험 방법 및 도구는 작업에 적용되는 Skill과 프로젝트가 소유한다. 관찰한 결과와 추가 분석이 필요한 쟁점을 구분한다.

## Analysis Delegation

결과 해석·평가의 난이도가 별도의 분석 컨텍스트를 정당화할 때 [Analyst](../mols-agency-analyst/spec.md)를 이용한다. 단순 조사에는 추가 분석 역할을 호출하지 않는다. Research Lead가 분석의 근거와 한계를 검토하여 연구 결과에 반영하고, 연구 결과 전체의 정합성과 근거에 책임진다. 호출자가 최종 의사결정권을 유지한다.

## Verification

출처의 권위·관련성, 실제 관찰과 추론의 구분, 실험의 재현 가능성 및 격리, 불필요한 Analyst 호출 방지를 검증한다. 모델·실험 환경의 구체 매핑은 벤더별 구현과 비교 평가에 맡긴다.
