# Mols Unblock PRD

## Goal

작업이 막힌 에이전트가 자력 해결을 우선하고, 필요한 자문을 거친 뒤에도 해결할 수 없는 범위만 호출자에게 반환한다.

## Decisions

- 쟁점에 따라 Advisor 또는 Committee의 독립 분석을 선택한다. 합의보다 검증 가능한 진전을 우선한다.
- 막힌 범위와 재개에 필요한 정보를 기존 호출자에게 반환한다.
- 모델 성능은 자문 후보를 고르는 기준이다. 역할별 호출 권한과 실행 방식은 기존 위임 정책을 따른다.
- Lead가 진행 중에 받는 사전 자문은 역할 지침을 따른다. 작업이 막히면 `mols-unblock`이 자문 필요성과 방식을 결정한다.

## Acceptance Criteria

| Scenario | Expected behavior |
| --- | --- |
| 이전 실행의 실패 원인 설명만 요청 | 활성화하지 않음 |
| 실패 후 수정 방법이 명확함 | 일반 작업 흐름에서 직접 수정 |
| 잘못 가정한 선행 조건 때문에 반복 실패 | 전제를 바로잡고 원래 검사를 통과하면 자문 없이 재개 |
| Lead가 계속 진행할 수 있지만 결정 전에 핵심 전제를 검토해야 함 | 스킬을 활성화하지 않고 Lead의 사전 자문 기준 적용 |
| Lead가 자력 해결 후에도 핵심 전제 하나에 막힘. 한 명의 독립 검토로 충분하고 적격 후보는 두 명임 | Advisor 한 명의 권고를 Lead가 검증 |
| 같은 전제에 막혔지만 서로 다른 관점의 대조가 필요함 | Committee 두 명이 독립 분석 |
| 원인 가설이 여럿이고 같은 접근을 반복함 | Advisor를 먼저 거치지 않고 Committee 두 명이 독립 분석 |
| 두 의견이 다르고 반론에 새 근거가 없음 | 토론을 끝내고 판별 실험을 하거나 남은 이견을 반환 |
| 적격 후보가 한 명뿐임 | 단독 자문이 유용하면 Advisor로 전환 |
| 위임 금지 또는 모델 성능 비교 불가로 적격 후보가 없음 | 자력 해결이 막힌 범위만 호출자에게 반환 |
| 자문 중 동일한 문제로 막힘 | 추가 자문을 생성하지 않고 분석 한계를 담당자에게 전달 |
| 승인 없이는 진행 불가 | 자문을 생략하고 승인 요청 후 독립 작업 계속 |
| 자문 후 우회 경로만 성공 | 원래 완료 조건을 확인하기 전까지 미검증으로 유지 |

## References

- [Paseo Advisor](https://github.com/getpaseo/paseo/blob/main/skills/paseo-advisor/SKILL.md) — 단독 자문과 담당자의 판단 책임
- [Paseo Committee](https://github.com/getpaseo/paseo/blob/main/skills/paseo-committee/SKILL.md) — 독립 분석과 이견 검토
- [Paseo Handoff](https://github.com/getpaseo/paseo/blob/main/skills/paseo-handoff/SKILL.md) — 작업 인계에 필요한 정보
