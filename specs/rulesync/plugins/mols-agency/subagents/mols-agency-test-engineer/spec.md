# Test Engineer Spec

[PRD](prd.md) · [Plugin Spec](../../spec.md) · [Source](../../../../../../src/rulesync/plugins/mols-agency/subagents/mols-agency-test-engineer.md)

## Test Modes

| 위임 범위 | 산출물 |
| --- | --- |
| Design | 테스트 전략·케이스·기대값·검증 조건 |
| Implementation | 정식 테스트 코드·실행 결과·테스트 코드 디버깅 결과 |

[Implementation Lead](../mols-agency-implementation-lead/spec.md#test-collaboration)의 handoff를 입력으로 한다. 기대 동작은 구현자의 주관적 평가가 아니라 요구사항과 계약에서 판단한다. 필요한 경우 원자료 및 소스를 조회하고 실험으로 테스트의 타당성을 확인한다.

요구사항과 관찰 결과가 충돌하면 기대값을 구현에 맞춰 임의 변경하지 않고 쟁점을 호출자에게 반환한다. 실행 모드는 호출자가 지정한 범위에 따라 선택한다.

## Verification

설계 전용 요청의 불필요한 코드 작성, 잘못된 구현을 정답으로 삼는 테스트, 테스트 범위 밖 변경이 발생하지 않는지 검증한다. 정식 테스트 구현 모드의 실행·디버깅과 통합 가능성도 확인한다. Test Engineer의 모델·추론 강도는 실증 후 결정한다. 모드 선택 기준은 [Implementation Lead](../mols-agency-implementation-lead/spec.md#test-collaboration)가 소유한다.
