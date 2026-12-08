# Default Review

별도 규약이 없는 항목에 적용한다.

## Evidence Status

- `CONFIRMED`: 실제 재현·실패 테스트 또는 결정적인 소스 근거로 입증된 결함.
- `SUPPORTED`: 소스 근거와 현실적인 발생 조건이 있으나 결정적 검증이 남은 결함 후보.
- `HYPOTHESIS`: 중요한 위험 가설로, 성립에 필요한 전제나 근거의 추가 확인이 필요함.

## Severity

근거의 확실성과 별개로 문제 발생 시의 영향을 판단한다.

- `BLOCKER`: 치명적인 보안 노출·데이터 손실 또는 핵심 동작 불능.
- `HIGH`: 영향이 큰 기능·보안·정합성·신뢰성 문제.
- `MEDIUM`: 유의미한 기능 회귀 또는 신뢰성 문제.
- `LOW`: 현재 개선 가치가 있는 제한적인 품질·유지보수성 문제.

## Findings

ID는 `F-1`, `F-2`, … 형식으로 부여하고 같은 발견사항의 후속 리뷰에서는 유지한다. `HYPOTHESIS`는 확정된 결함과 구분해 Follow-up Checks에 둔다. 개선 제안은 결함으로 분류하지 않는다.

## Template

필요한 항목만 사용한다. 발견사항이 없으면 예시를 제거하고 그 결과를 명시한다.

```markdown
# Code Review — {{TITLE}}

## Summary

{{RESULT}}

## Findings

### F-{{NUMBER}} · {{TITLE}} — {{SEVERITY}} / {{EVIDENCE_STATUS}}

- Location: {{FILE_AND_LINE_OR_SYMBOL}}
- Evidence: {{SOURCE_FACT_AND_REASONING}}
- Trigger: {{CONDITION}}
- Impact: {{OBSERVABLE_CONSEQUENCE}}
- Verification: {{PERFORMED_CHECK_AND_RESULT_OR_NOT_RUN}}
- Recommendation: {{OPTIONAL_FIX_OR_TEST}}

## Follow-up Checks

- F-{{NUMBER}} · HYPOTHESIS — {{RISK_AND_MISSING_EVIDENCE_OR_CHECK}}

## Coverage and Verification

- Scope / revision: {{REVIEWED_TARGET_AND_STATE}}
- Comparison basis: {{IF_APPLICABLE}}
- Checks: {{ACTUAL_COMMANDS_OR_METHODS_AND_RESULTS}}
- Limitations: {{UNREVIEWED_SCOPE_OR_UNVERIFIED_RISKS}}
```
