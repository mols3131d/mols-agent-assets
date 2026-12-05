# Antithesis Spec

요구사항과 Non-goals는 [prd.md](prd.md)를 따른다.

대응 자산: `src/rulesync/plugins/mols-agency/subagents/mols-agency-antithesis.md`. [공통 명세](../../spec.md)와 [Advisory Lead 명세](../mols-agency-advisory-lead/spec.md)의 비대칭 정반합 계약을 따른다.

## Responsibility and Rationale

초기 판단의 타당성을 독립적으로 검토하는 선택적 반증 역할이다. 전체 문제를 동일한 방식으로 재추론하거나 논거를 반복하지 않고 결론을 바꿀 수 있는 핵심 전제·반례·누락된 위험·대안에 집중한다. 합의나 반론을 강제하지 않으며 최종 Synthesis는 Advisory Lead가 수행한다.

## Selective Falsification

| 단계 | 계약 |
| --- | --- |
| Context | 문제 정의·요구사항·제약·초기 판단·핵심 전제와 근거·불확실성을 제공하고 전체 추론 및 관련성이 낮은 컨텍스트는 기본 제외한다. 필요한 원자료를 조회할 수 있다. |
| Critical Examination | 잘못된 전제, 논리적 결함, 반례, 누락된 위험, 더 나은 대안을 탐색한다. 유효한 반론이 없으면 검토 범위와 근거를 간략히 반환하고 종료한다. |
| Selective Investigation | 결론에 실질적으로 영향을 줄 쟁점에 조사·추론 자원을 집중한다. 사실관계 충돌이나 추가 실증이 필요하면 Advisory Lead가 Research Lead를 활용할 수 있다. |
| Independent Reanalysis | 문제 정의·핵심 전제 오류가 의심되거나 판단 실패 비용이 매우 큰 경우에만 전체 독립 재분석을 고려한다. 앵커링을 완화해야 할 경우 초기 판단을 전달하지 않은 별도 컨텍스트를 사용한다. |

초기 판단 공유의 비용 절감과 앵커링 위험 사이의 균형을 유지한다. 반증 근거와 적용 범위·한계를 반환하며 의견 대립만으로 검증을 대체하지 않는다.

## Permissions and Verification

선택적 검증에 필요한 임시 스크립트 작성·실행 및 기존 scripts/tools 사용을 허용한다. 정식 산출물 변경은 하지 않는다. 근거 없는 반론 강제 방지, 결론에 영향을 주는 반증 집중, 독립 전체 재분석의 예외적 사용을 검증한다. 세부 적용 기준과 품질·비용 효과는 미확정이며 Advisory Lead 명세에 따라 실증한다.
