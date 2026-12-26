---
description: 에이전트 자산의 Spec·Eval이나 리뷰 결과를 작성할 때 양식을 선택합니다.
---

# Templates

## Agent Assets

- [Spec](../../src/rulesync/skills/mols-agent-asset/templates/spec.md) — 자산·패밀리의 설계 의도와 결정 근거
- [Eval](../../src/rulesync/skills/mols-agent-asset/templates/eval.yaml) — 요청별 기대 행동과 회귀 사례

## Review

`{{ ... }}`, `{% if ... %}`, `{% for ... %}`는 Jinja2 없이도 쓸 수 있는 작성용 표기입니다. 실제 값을 채운 뒤 쓰지 않는 선택 섹션과 템플릿 표기를 지웁니다.

GitHub PR Review·comment에는 이 양식 대신 native review와 thread를 씁니다.

양식(출력 구조)과 `.spec.md`(필드 의미와 작성·생략 조건)를 함께 고릅니다.

- **일반 리뷰** [Review](review.md) · [Spec](review.spec.md) — 단일 검토의 결론·Finding·검증 결과
- **다관점 리뷰** [Multi-perspective Review](review-multi-perspective.md) · [Spec](review-multi-perspective.spec.md) — 여러 관점의 후보를 비교·판정한 결과

가로:세로 3:4 화면에 항목을 세로로 배치합니다. Finding마다 근거·영향·조치를 묶습니다. 긴 설명에는 다열 표를 쓰지 않습니다.
