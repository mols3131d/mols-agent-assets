# Mols Unblock PRD

## Goal

막히면 먼저 직접 해결을 시도한다. 필요하면 자문을 구한다. 미해결 범위만 호출자에게 반환한다.

## Decisions

- 쟁점에 맞춰 Advisor 또는 Committee를 고른다. 합의보다 검증 가능한 진전을 우선한다.
- 반환 시 재개 조건을 밝힌다.
- 모델 성능으로 후보를 선별한다. 역할별 호출 권한·실행 방식은 기존 위임 정책을 따른다.
- Lead는 사전 자문에는 역할 지침을, 작업이 막히면 `mols-unblock`을 따른다.

## Acceptance Criteria

| Scenario | Expected behavior |
| --- | --- |
| 이전 실행의 실패 원인 설명만 요청 | 활성화하지 않음 |
| 실패 후 수정 방법이 명확함 | 일반 절차로 직접 수정 |
| 선행 조건을 잘못 가정해 반복 실패 | 전제 수정 후 원래 검사를 통과하면 자문 없이 재개 |
| Lead가 진행 가능한 작업의 핵심 전제를 사전 검토 | 스킬을 생략하고 Lead의 사전 자문 기준 적용 |
| 기본 메인 에이전트·Chief·Lead 외의 역할이 직접 해결하지 못함 | Advisor나 Committee를 호출하지 않고 쟁점과 재개 조건을 호출자에게 반환 |
| 위임 스킬 없이 단독 자문 또는 Committee에 질문 | 신규·후속 요청마다 각 자문자에게 직접 호출자의 역할 전달 |
| Lead가 직접 시도해도 핵심 전제에 막힘. 적격 후보 두 명 중 한 명의 검토로 충분함 | Advisor 한 명의 권고를 Lead가 검증 |
| 같은 전제에 여러 관점이 필요함 | Committee 두 명이 독립 분석 |
| 원인 가설이 여럿이고 같은 접근을 반복함 | 즉시 Committee 두 명이 독립 분석 |
| 두 의견이 다르고 반론에 새 근거가 없음 | 토론 종료 후 판별 실험 또는 남은 이견 반환 |
| 적격 후보가 한 명뿐임 | 단독 자문이 유용하면 Advisor로 전환 |
| 위임 금지나 모델 성능 비교 불가로 적격 후보 없음 | 직접 해결하지 못한 범위만 호출자에게 반환 |
| 자문 중 같은 문제로 막힘 | 추가 자문 없이 분석 한계를 담당자에게 전달 |
| 승인 없이는 진행 불가 | 자문 없이 승인 요청 후 독립 작업 계속 |
| 자문 후 우회 경로만 성공 | 원래 완료 조건 확인 전까지 미검증 유지 |

## References

- [Paseo Advisor](https://github.com/getpaseo/paseo/blob/main/skills/paseo-advisor/SKILL.md) — 단독 자문과 담당자의 판단 책임
- [Paseo Committee](https://github.com/getpaseo/paseo/blob/main/skills/paseo-committee/SKILL.md) — 독립 분석과 이견 검토
- [Paseo Handoff](https://github.com/getpaseo/paseo/blob/main/skills/paseo-handoff/SKILL.md) — 작업 인계 정보
