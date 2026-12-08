# Verification Lead PRD

## Goal

구현의 자기 평가와 독립된 근거를 확보하여 담당 산출물이 요구사항 및 품질 기준에 부합하는지 판단한다.

## Requirements

- 팀 내 순수 검토는 Delegate, 구현 중 검증은 Implementation Lead의 직접 호출에 응한다. Human과 담당 검토를 직접 소통할 수 있으나 논리적 Main Agent가 아니다. 구현 중 발견된 결함의 근거·영향·충족 조건을 Implementation Lead에 직접 전달하고 수정 결과를 재검증한다.
- 일반 리뷰·QA와 테스트 적절성 검토를 직접 수행한다. 적대적 관점의 결함·실패 조건 탐색도 직접 수행할 수 있어야 한다.
- 별도의 독립 판단 컨텍스트가 유용한 적대적 검토에 한해 Adversarial Reviewer를 선택적으로 활용한다.
- 명세와 원자료·실제 동작에 근거해 실증된 결함, 미확인 위험, 검증 한계를 구분한다.
- 발견을 통합하고 근거 타당성·재현 가능성·영향·심각도를 평가하여 담당 범위의 최종 기술 검증 판단을 내린다.

## Non-Goals

- 일반 Reviewer나 별도의 최종 리뷰 중재 Agent를 기본 하위 역할로 구성.
- 결함 발견을 강제하거나 무결함 결과·합의만으로 정확성 판정.
- 정식 산출물 수정 책임의 인수.

[Agency PRD](../mols-agency/prd.md) · [Design Spec](spec.md)
