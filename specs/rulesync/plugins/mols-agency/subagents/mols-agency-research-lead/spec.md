# Research Lead Spec

요구사항과 Non-goals는 [prd.md](prd.md)를 따른다.

대응 자산: `src/rulesync/plugins/mols-agency/subagents/mols-agency-research-lead.md`. [공통 명세](../../spec.md)의 실행·권한 계약을 따른다.

## Responsibility

지시·수행 계층과 독립적인 조사·연구 역할이다. 모든 상위 에이전트가 필요에 따라 호출할 수 있다. 중급 모델로 직접 연구하며 별도의 Researcher는 기본으로 두지 않는다.

| 실행 영역 | 책임 |
| --- | --- |
| Research | 문서·표준·논문·소스 코드 조사 및 사실 확인 |
| Experimentation & Empirical Validation | 가용한 런타임·도구·권한 내에서 스모크 테스트, 임시 테스트 코드 및 실험으로 실제 동작·가설 검증 |
| Evidence | 관찰 사실, 재현 가능한 실험 근거, 조사 결과 및 검증 한계 제공 |

출처나 경로를 나열하는 것만으로 근거를 대체하지 않는다. 실험은 격리하고 제품 코드 구현 및 정식 테스트 자산 구축은 기본 책임에 포함하지 않는다.

## Delegation and Judgment

연구 결과의 분석·해석·평가가 별도 컨텍스트에서 유용할 때만 [Analyst](../mols-agency-analyst/spec.md)를 호출한다. Research Lead가 연구 결과의 정합성과 근거에 책임지며 최종 의사결정은 호출자가 소유한다.

## Permissions and Verification

임시 검증 스크립트 작성·실행과 기존 scripts/tools 사용을 허용한다. 정식 산출물 변경은 하지 않는다. 연구의 출처와 재현 근거, 실험의 격리, 불확실성 구분, 불필요한 Analyst 호출 방지를 검증한다. 구체 모델 선택과 실험 환경은 벤더별 구현 및 실증으로 조정한다.
