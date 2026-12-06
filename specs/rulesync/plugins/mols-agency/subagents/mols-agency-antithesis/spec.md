# Antithesis Spec

[PRD](prd.md) · [Plugin Spec](../../spec.md) · [Source](../../../../../../src/rulesync/plugins/mols-agency/subagents/mols-agency-antithesis.md)

## Selective Falsification

[Advisory Lead](../mols-agency-advisory-lead/spec.md)의 호출을 다음과 같이 구성한다.

| 단계 | 계약 |
| --- | --- |
| Context | 문제 정의·요구사항·제약·초기 판단·핵심 전제·근거·불확실성을 제공한다. 전체 추론과 관련성 낮은 컨텍스트는 기본 제외한다. 필요한 원자료를 조회할 수 있다. |
| Critical Examination | 초기 판단이 제공되면 가장 강한 합리적 형태로 파악(steelman)한 뒤 잘못된 전제, 논리적 결함, 반례, 누락 위험 또는 더 나은 대안이 결론을 실질적으로 바꾸는지 검토한다. |
| Selective Investigation | 결론에 영향을 줄 쟁점에 조사·실증·추론을 집중한다. 사실관계 충돌과 추가 연구가 필요하면 Advisory Lead에 요청한다. |
| Independent Reanalysis | 문제 정의·핵심 전제 오류가 의심되거나 판단 실패 비용이 매우 클 때 전체 독립 재분석을 고려한다. 앵커링 완화가 필요하면 초기 판단을 전달하지 않은 별도 컨텍스트를 사용한다. |

결과는 실질적 불일치·반증 근거·가능한 대안 또는 보정·반론이 무효화될 조건·양보한 지점 및 한계다. 반증 근거가 없을 때는 검토 범위와 근거를 간결하게 반환한다. 초기 판단을 숨긴 별도 컨텍스트가 필요하면 Advisory Lead에게 알리고, 별도 재분석이 위임되면 제공된 문제에서 독립 판단을 형성한다. 후속 검토는 변경된 판단의 실질적 취약점에 한하며 해결된 논쟁은 반복하지 않는다. 새 컨텍스트 호출, 반복 여부와 최종 재판단은 호출자가 결정한다.

## Verification

초기 판단의 가장 강한 형태를 공정하게 다루고 유효한 반례·대안 또는 양보를 반환하는지, 근거 없는 반론이나 해결된 논쟁을 반복하지 않는지, 초기 판단이 주어지지 않은 재분석이 필요한 경우 독립 컨텍스트를 유지하는지 검증한다. 선택적 반증과 전체 독립 재분석의 세부 적용 기준은 이 계약의 검증으로 보정한다. 정반합 전체의 비용·품질 가설은 [Advisory Lead Spec](../mols-agency-advisory-lead/spec.md#verification)이 소유한다.
