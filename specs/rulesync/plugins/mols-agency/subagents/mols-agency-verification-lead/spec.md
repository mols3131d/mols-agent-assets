# Verification Lead Spec

[PRD](prd.md) · [Plugin Spec](../../spec.md) · [Source](../../../../../../src/rulesync/plugins/mols-agency/subagents/mols-agency-verification-lead.md)

## Review Modes

| 모드 | 실행 계약 |
| --- | --- |
| Direct | Verification Lead가 명세·정합성·코드 품질·테스트 적절성과 기본 실패 조건을 직접 검토 |
| Targeted | 일반 리뷰에서 식별한 위험·불확실한 쟁점만 [Adversarial Reviewer](../mols-agency-adversarial-reviewer/spec.md)에 선택적으로 위임 |
| Parallel | 넓거나 독립적인 검토 범위를 Delegate가 분할하는 [수평 확장](../../spec.md#horizontal-scaling) |

Direct와 Targeted는 개별 Lead의 수행 방식이다. 별도 specialist가 필요하지 않은 적대적 검토는 Verification Lead가 직접 수행한다. 일반 리뷰와 적대적 검토의 작업이 독립적이면 Lead와 specialist가 병렬 실행할 수 있으며, 목적과 검토 범위를 분리해 중복을 줄인다. 전문 관점(보안, 동시성, 경계 조건, 예외 처리, 상태 일관성, 불변식, 장애 전파·복구, 테스트 적절성, 아키텍처)은 별도 일반 Reviewer 대신 필요한 Skill로 구성한다.

## Context Boundary

요구사항, 제약, 설계 명세, 소스·변경 사항, 테스트, 실행 환경, 검토 범위와 원자료를 제공한다. 독립 검증의 입력에서는 구현자의 자기 평가를 기본 제외하고, Adversarial Reviewer의 입력에서는 일반 리뷰의 최종 판단도 기본 제외한다. Targeted 요청에는 위험 영역·쟁점을 제공하고 주관적 결론은 필요한 경우에만 전달한다.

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

격리된 임시 실험으로 재현할 수 있는 결함은 실제 동작과 연결한다. 통합 판단 전에 근거의 타당성 및 재현 가능성을 검토하여 중복 발견을 제거하고, 심각도 및 남은 위험을 평가한다. 복수 범위의 충돌이나 전체 산출물의 기술적 정합성은 지정 Verification Lead가 통합 검증한다. 추가 조사·실증은 Research Lead에게, 복잡한 설계 판단은 Advisory Lead에게 요청할 수 있다. 필수 검증을 수행한 뒤, 새로운 결함이나 근거를 확보할 기대 효용이 추가 비용을 상회할 때만 추가 검토를 진행한다. 필수 검증이 불가능하거나 미완료된 경우 검증 한계를 명시하며 성공으로 판정하지 않는다.

## Verification

직접 적대적 검토와 선택적 위임, Direct·Targeted 사이의 중복 추론 방지, 독립 handoff, 재현 근거 및 최종 검증 책임을 확인한다. 모드 선택 기준과 모델·추론 강도는 비용과 품질의 비교로 보정한다. Parallel의 확장 기준은 [공통 명세](../../spec.md#horizontal-scaling)가 소유한다.
