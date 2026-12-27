< 기존 리뷰 문서에 Responses를 추가·갱신한다. 별도 문서 요청 시에만 아래 제목·요약을 넣는다. >

# Code Review Response — {{TITLE}}

> {{RESULT}}
>
> {{OPTIONAL_SUMMARY}}

## Responses

< 원문 지적마다 반복한다. 선택 항목은 해당할 때만 쓴다. 지침과 기준표는 출력하지 않는다. >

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

< 재현 시에만 Reproduction을 넣는다. >

< 일부만 수용하면 Assessment에 나머지 부분의 판단과 근거도 적는다. 지적 전체가 범위 밖이거나 기각됐으면 한 문장으로 요약하고 이후 항목은 뺀다. >

< 원래 라벨을 유지한다. 작성자 평가는 인용문에 적는다. 해당 없으면 N/A로 쓴다. >

| Label | < 작성자 평가 기준 > |
| --- | --- |
| Disposition | < Accepted(수용) · Partially Accepted(일부 수용) · Rejected(기각) > |
| | < Deferred(판단 보류) · Out of Scope(범위 밖) > |
| Resolution | < Resolved(해결 확인) · Unresolved(문제 지속 확인) · Unverified(해결 여부 미검증) > |
| Severity | < Critical(복구 어려운 손실 또는 전면 중단) · High(우회 불가 주요 기능 실패) > |
| | < Medium(우회 가능 기능 제한) · Low(경미한 영향) > |
| Confidence | < `Verify`에서 평가한 주장별 근거 강도 > |
