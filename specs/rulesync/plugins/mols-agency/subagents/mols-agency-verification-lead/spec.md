# Verification Lead Spec

[PRD](prd.md) · [Plugin Spec](../../spec.md) · [Source](../../../../../../src/rulesync/plugins/mols-agency/subagents/mols-agency-verification-lead.md)

## Review Modes

| 모드 | 실행 계약 |
| --- | --- |
| Direct | Verification Lead가 명세·정합성·코드 품질·테스트 적절성과 기본 실패 조건을 직접 검토 |
| Targeted | 위험·불확실한 쟁점에 [Adversarial Reviewer](../mols-agency-adversarial-reviewer/spec.md)를 선택적으로 호출 |
| Parallel | 넓거나 독립적인 검토 범위를 Delegate가 분할하는 [수평 확장](../../spec.md#horizontal-scaling) |

Direct와 Targeted는 개별 Lead의 수행 방식이다. 일반 리뷰와 적대적 리뷰의 목적이 독립적이면 함께 병렬 실행할 수 있다. 전문 관점(보안, 동시성, 경계 조건, 예외 처리, 상태 일관성, 불변식, 장애 전파·복구, 테스트 적절성, 아키텍처)은 별도 일반 Reviewer 대신 필요한 Skill로 구성한다.

## Context Boundary

요구사항, 제약, 설계 명세, 소스·변경 사항, 테스트, 실행 환경, 검토 범위와 원자료를 제공한다. 구현자의 자기 평가나 일반 리뷰의 최종 판단은 기본 제외한다. Targeted 요청에는 위험 영역·쟁점을 제공하고 주관적 결론은 필요한 경우에만 전달한다.

## Finding Contract

다음 항목은 Verification Lead와 Adversarial Reviewer가 공유하는 검증 근거의 계약이며, 출력 양식 자체를 강제하는 것은 아니다.

| 항목 | 의미 |
| --- | --- |
| Finding | 결함 또는 잠재적 위험 |
| Evidence | 명세·코드 위치·관찰 결과 등 근거 |
| Trigger | 발생 조건 |
| Reproduction | 재현 방법·실험 결과·논리적 반례 |
| Impact | 영향 |
| Severity | 심각도 |
| Confidence | 확실성 및 검증 한계 |

격리된 임시 실험으로 재현할 수 있는 결함은 실제 동작과 연결한다. 통합 판단 전에 근거의 타당성 및 재현 가능성을 검토하여 중복 발견을 제거하고, 심각도 및 남은 위험을 평가한다. 복수 범위의 기술적 충돌은 지정 Verification Lead가 통합 검증하며 추가 조사·자문은 독립 지원 영역에 요청할 수 있다.

## Verification

Direct와 Targeted의 중복 추론 방지, 구현 컨텍스트로부터의 독립성, 재현 근거의 정확성 및 최종 검증 책임을 확인한다. 추가 검토의 기대 효용·비용, 모드·병렬화 선택 기준과 모델·추론 강도는 실증 후 확정한다.
