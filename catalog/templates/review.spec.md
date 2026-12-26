---
description: 일반 리뷰를 3:4 세로 화면에 맞게 작성할 때 항목별 근거·영향·조치와 검증 결과의 작성 계약을 확인합니다.
---

# Review Template Spec

[Review](review.md)는 **한 대상**(코드·문서·설계·운영 등)의 검토 결과와 근거를 표시하는 범용 Markdown 양식입니다.

## Fields

- `title` — 검토 결과를 식별할 제목
- `verdict` — 검토 범위 내 판정(해당 정책의 용어 사용)
- `summary` — 핵심 근거와 필요한 조치(1~3문장)
- `target` — 실제 검토 대상의 링크·식별자
- `revision` — 기준 revision/version/baseline(인라인 코드)
- `scope` — 실제 검토 범위. 부분 검토를 전체 검토로 표시하지 않습니다.
- `findings` — 확정된 문제와 실질적 관찰만 기록합니다. 근거가 부족한 후보는 제외합니다.
- Finding마다 `id`(고정 식별자 `F1`…), `severity`(적용할 분류), `summary`(짧은 문제 설명)를 적습니다.
- `finding.evidence` — 확인한 사실과 근거의 직접 링크·위치를 반드시 적습니다.
- `finding.impact` — 영향과 발생 조건, 대상(누구·무엇)
- `finding.action` — 필요한 조치. 없으면 값을 비우고 Action을 생략합니다.
- `validation` — 항목별 `name`(check), `result`(상태), `evidence`(결과와 근거). 실행하지 않은 주요 check도 상태와 이유를 밝힙니다.
- `risks_and_limits` — 남은 위험, 확인하지 못한 부분, 재검토 조건. Finding·Validation은 반복하지 않습니다.

## Rendering

기본 화면은 **가로:세로 3:4**입니다. 결론(callout 한 번) → Finding별 근거·영향·조치 → 검증 결과 순으로 세로 배치합니다.

- Finding이 없으면 `Findings`에 "확인된 finding 없음."이라고 씁니다.
- Finding 제목(ID·severity·짧은 summary) 바로 아래에 Evidence·Impact와 필요한 Action을 둡니다.
- 요약표나 `Details`에 같은 내용을 반복하지 않습니다.
- 기존 `details`의 근거·영향·조치는 해당 `finding`에 합칩니다.

긴 설명은 다열 표에 넣지 않습니다. 문장과 목록은 자연스럽게 줄바꿈되도록 씁니다.

긴 URL·경로에는 짧고 구체적인 링크 이름을 씁니다. Heading의 summary와 인라인 코드 식별자도 짧게 유지합니다.

- `severity`·`verdict` — 대상 프로젝트 기준을 따릅니다. 기준이 없으면 분류가 없다고 밝힙니다. 등급·승인을 임의로 정하지 않습니다.
- Validation — `✅ Pass` / `❌ Fail` / `⚪ Not Verified` 등의 구분을 권장합니다. 미실행·접근 불가 시 통과로 표시하지 않습니다.

최종 문서에 미치환 표기를 남기지 않습니다.

- `{{ value }}` — 확인한 값으로 교체
- `{% for ... %}` — 실제 행 수만큼 반복
- `{% if ... %}` — 조건에 맞는 section만 표시
- `Risks and Limits` — 필요할 때만 표시

해상도와 renderer는 사용 환경에 맞춥니다. 긴 설명·링크·revision을 담은 예시로 3:4 화면에서 가로 스크롤이나 축소 없이 핵심을 읽을 수 있는지 확인합니다.

## Boundaries

이 양식은 리뷰 방법·절차, 심각도 기준, 승인 정책과 승인·merge 권한을 정하지 않습니다.

결과물에는 대상 환경의 계약에 따라 필요한 frontmatter를 추가합니다. GitHub PR Review에는 이 양식을 쓰지 않습니다.
