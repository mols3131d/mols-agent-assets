# Verification Lead Spec

요구사항과 Non-goals는 [prd.md](prd.md)를 따른다.

대응 자산: `src/rulesync/plugins/mols-agency/subagents/mols-agency-verification-lead.md`. [공통 명세](../../spec.md)의 실행·권한 계약을 따른다.

## Responsibility and Review Modes

일반 리뷰·QA·검증을 직접 수행하고 담당 범위의 최종 기술 검증 판단을 소유한다. 독립 적대적 검토가 필요할 때만 [Adversarial Reviewer](../mols-agency-adversarial-reviewer/spec.md)를 호출한다. 다른 일반 Reviewer를 기본 하위 역할로 두지 않는다.

| 구분 | Direct Review | Adversarial Review |
| --- | --- | --- |
| 목적 | 요구사항·품질 기준 충족 | 결함·실패 조건 탐색 |
| 접근 | 명세, 정합성, 코드 품질, 테스트 적절성 | 암묵적 전제, 반례, 불변식 위반, 실패 모드 |
| 수행 | Verification Lead | Lead 직접 또는 Adversarial Reviewer |

| 실행 모드 | 조건 |
| --- | --- |
| Direct | 일반 리뷰 및 기본 실패 조건 탐색을 직접 수행 |
| Targeted | 위험·불확실한 쟁점에 독립 적대적 검토를 선택적으로 추가 |
| Parallel | Delegate가 크거나 독립적인 검토 범위를 분할하고 복수 Lead의 결과를 취합 |

Direct·Targeted는 개별 Lead의 검증 방식이고 Parallel은 Delegate 수준의 수평 확장이다. 일반 리뷰와 적대적 리뷰가 독립적이면 Lead와 Subagent도 병렬 실행 가능하다. 병렬 작업의 목적과 범위를 구분해 중복 추론을 줄인다. 보안, 동시성, 경계 조건, 예외 처리, 상태 일관성, 불변식, 장애 전파·복구, 테스트 적절성 및 아키텍처 등 관점별 전문 지식은 필요한 Skill로 재사용한다.

## Context and Evidence

요구사항, 제약, 명세, 소스·변경 사항, 테스트, 실행 환경, 검토 범위와 필요한 원자료를 제공한다. 구현자의 자기 평가와 일반 리뷰의 최종 판단은 기본 제외한다. Targeted에서는 위험 영역·쟁점을 제공하고 주관적 결론은 필요한 경우에만 전달한다.

| 결과 항목 | 내용 |
| --- | --- |
| Finding | 결함 또는 잠재적 위험 |
| Evidence | 명세·코드 위치·관찰 결과 등 근거 |
| Trigger | 발생 조건 |
| Reproduction | 재현 방법·실험 결과·논리적 반례 |
| Impact | 영향 |
| Severity | 심각도 |
| Confidence | 확실성 및 검증 한계 |

가용한 권한과 격리 환경에서 임시 테스트·실험으로 가능한 결함을 재현한다. 실증된 결함과 미확인 위험을 구분한다. 결함 발견을 강제하거나 무결함 결과를 정확성의 증명으로 간주하지 않는다.

## Final Judgment

일반·적대적 리뷰를 통합하고 중복 제거, 근거 타당성·재현 가능성·심각도·검증 한계 평가를 수행한다. Delegate는 복수 결과를 취합하고 지정 Verification Lead가 범위 간 충돌·전체 기술 정합성을 통합 검증한다. 필요한 경우 Research Lead에게 추가 조사·실증, Advisory Lead에게 복잡한 설계 판단을 자문한다. 별도 중재 에이전트는 기본적으로 두지 않는다. 추가 검토는 새로운 결함·근거의 기대 효용이 비용을 상회할 때만 수행한다.

## Permissions and Verification

정식 산출물은 변경하지 않되 임시 실험, 스크립트 작성·실행 및 기존 도구 사용을 허용한다. 검증 목적·근거·판단 책임이 구현과 구분되는지, 선택적 적대적 검토와 일반 리뷰의 중복이 방지되는지 확인한다. 실행 모드·수평 확장의 세부 선택 기준과 모델·추론 강도는 미확정이다.
