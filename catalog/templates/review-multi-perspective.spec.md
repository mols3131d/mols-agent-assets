---
description: 다관점 리뷰의 관점별 근거, 후보 채택·제외·미해결 판단과 통합 Finding을 Markdown으로 기록할 때 사용합니다.
---

# Multi-perspective Review Template Spec

[Multi-perspective Review](review-multi-perspective.md)는 **검토 질문별 평가와 근거**를 종합합니다. 공통 판정, Finding·Validation, 3:4 세로 구성은 [Review Spec](review.spec.md)을 따릅니다.

## Perspectives

`perspectives`에는 **실제로 검토한 서로 다른 관점 2개 이상**을 적습니다. 관점의 이름·수와 검토자 구성은 고정하지 않습니다.

관점별 제목(`name`) 아래에 필드를 세로로 배치합니다.

- `reviewer_method` — 실제 검토 주체·방법과 컨텍스트 공유 여부
- `focus` — 검토한 질문·범위
- `assessment` — 관찰과 판단
- `evidence` — 확인 가능한 근거

한 주체가 순차로 검토했다면 독립 검토로 표시하지 않습니다. 이름만 바꾼 의견은 별도 관점으로 세지 않습니다.

## Candidate Decisions

후보가 없으면 그 사실을 밝힙니다. 후보를 꾸며내지 않습니다.

원인이나 주장이 같은 후보는 합칩니다. 각 후보에 `C1`, `C2`… ID를 붙입니다.

- `candidate.perspectives` — 후보를 제기한 관점
- `candidate.claim` — 검토할 주장
- `candidate.rationale` — 근거·반증·판단 이유

다수결이나 reviewer 동의를 `candidate.decision`의 근거로 삼지 않습니다.

- `Accept` — 근거가 성립해 최종 Finding에 반영
- `Drop` — 불성립·비관련·중복 등으로 제외
- `Open` — 판정을 바꿀 수 있으나 근거가 부족함

`Accept`일 때만 `candidate.finding_id`에 확정된 `F` ID를 적습니다.

`Drop`과 `Open`에는 이 값이 필요 없습니다. 이때 Finding은 항상 `—`로 표시합니다.

`Open`이면 결정 조건과 남은 검증을 `Risks and Limits`에 적습니다.

## Rendering and Boundary

- `Findings` — 채택한 후보 중 확인된 내용만 중복 없이 표시
- `Perspectives` — 관점별 입력
- `Candidate Decisions` — 채택·제외·미해결의 판단 근거

반복 설명은 ID·링크로 대체합니다. 관점별 평가와 후보에는 다열 표를 쓰지 않습니다.

후보별 제목(ID·Decision) 아래에 주장 → 관련 관점 → 판단 이유 → Finding 연결 순으로 배치합니다.

관점별 주장과 후보는 증거로 평가합니다. 해결되지 않은 실질적 이견을 결론에 임의로 합치지 않습니다.

이 양식은 특정 workflow를 정하지 않습니다. 독립성을 보장하거나 최종 승인 권한을 부여하지 않습니다.
