< 기존 리뷰 문서에서는 Responses 섹션을 추가하거나 갱신한다. 별도 문서를 요청받은 경우에만 아래 제목과 요약을 포함한다. >

# Code Review Response — {{TITLE}}

> {{RESULT}}
>
> {{OPTIONAL_SUMMARY}}

## Responses

< 주장별로 반복하고, 선택 항목은 해당할 때만 포함한다. 작성 지침과 아래 기준표는 출력하지 않는다. >

### {{ORIGINAL_ID_OR_LOCATION}}: {{CLAIM_TITLE}}

> {{DISPOSITION}} | {{RESOLUTION}}
>
> Severity: {{SEVERITY}} | Confidence: {{CONFIDENCE}}

- {{OPTIONAL_REVIEW_REFERENCE}}
- **Assessment**
  - {{JUDGMENT_AND_BASIS}}
  - {{OPTIONAL_DIFFERENCE_FROM_REVIEWER_AND_REASON}}
- **Reproduction**
  - {{INPUT_OR_COMMAND}}
  - Expected: {{EXPECTED_RESULT}}
  - Actual: {{ACTUAL_RESULT}}
- **Action**
  - {{CHANGE_OR_REASON_FOR_NO_CHANGE}}
- **Verification**
  - {{CHECK_AND_RESULT}}
  - {{OPTIONAL_LIMITATIONS}}

< 재현한 경우에만 Reproduction을 포함한다. >

< 범위 밖이거나 기각한 주장은 Assessment에 한 문장으로 요약하고 이후 항목은 생략한다. >

< 원래 라벨은 보존하고 인용문에는 작성자의 평가를 표시한다. 해당하지 않는 값은 N/A로 표시한다. >

| Label | < 작성자 평가 기준 > |
| --- | --- |
| Disposition | < Accepted(수용) · Rejected(기각) · Deferred(판단 보류) > |
| Resolution | < Resolved(해결 확인) · Unresolved(문제 지속 확인) · Unverified(해결 여부 미검증) > |
| Severity | < Critical(복구하기 어려운 손실 또는 전면 중단) · High(우회할 수 없는 주요 기능 실패) > |
| | < Medium(우회할 수 있는 기능 제한) · Low(경미한 영향) > |
| Confidence | < High(핵심 전제와 결과 확인) · Medium(근거는 있으나 핵심 전제나 원인이 불확실) · Low(추측이나 간접 단서에 의존) > |
