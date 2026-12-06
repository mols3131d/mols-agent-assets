---
name: mols-agent-asset-review
description: >-
  Run a read-only stepwise review playbook for agent assets. Loads each
  applicable step just-in-time and skips inapplicable steps without reading,
  combining native tools, a bundled check script, semantic review, and
  hypothesis review. Reports only F1..Fn Confirmed and Hypothesis findings with
  P1-P4 priorities without edits or suggestions. For family-managed assets, not
  third-party assets or evals.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Mols Agent Asset Review

에이전트용 자산(Rule, Skill, Subagent)을 단계별 플레이북으로 읽기 전용 리뷰한다.

## Playbook

레퍼런스를 선로드하지 않는다. 각 단계에 진입할 때 해당 파일 1개만 읽고 실행한 뒤 다음으로 넘어가며, 스킵 조건에 해당하면 파일을 읽지 않고 건너뛴다.

| 단계 | 실행 대상 | 미로드 스킵 조건 | 산출 |
| --- | --- | --- | --- |
| 1. 기준·단계 선정 | 인라인 | 없음 | 대상, 외부 기준, 실행·스킵 단계 |
| 2. 네이티브 | [native.md](references/native.md) | 적용 가능한 네이티브 도구·린터 없음 | 통과·실패·미실행 기록 |
| 3. 스크립트 | `uv run scripts/check.py` 실행 | `uv` 미설치·실행 불가 또는 대상 파일 없음 | 기계적 `Confirmed` 목록 |
| 4. 의미 검토 | [semantic.md](references/semantic.md) | 기계 검증 또는 가설 검토만 요청 | 의미·구조 `Confirmed` 후보 |
| 5. 가설 검토 | [hypothesis.md](references/hypothesis.md) | 단순 규격 확인 또는 가설 불필요 | `Hypothesis` 후보 |
| 6. 분류·보고 | 아래 Output 인라인 | 없음 | `F1`… Findings + 미검증 한계 |

1단계에서 대상 자산, 외부 기준(표준·대상 프로젝트 규칙·패밀리 원칙), 실행·스킵 단계를 먼저 확정한다. 직접 생성·관리하지 않은 외부 자산에는 패밀리 개인 관행을 강제하지 않으며, 앞 단계에서 검증한 항목은 뒤 단계에서 반복하지 않는다. `mols-agent-asset` 전역 레퍼런스는 4~5단계에서 필요할 때만 로드한다.

## Output

Findings는 확정 결함(`Confirmed`)과 위험 가설(`Hypothesis`)만 보고하며 개선 제안은 작성하지 않는다.

| 우선순위 | 이모지 | 수준 | 의미 |
| --- | --- | --- | --- |
| P1 | 🔴 | Urgent | 즉시 조치가 필요한 치명적·차단 수준 |
| P2 | 🟠 | High | 우선 해결이 필요한 높은 심각도·중요도 |
| P3 | 🟡 | Medium | 일반 처리 대상의 중간 심각도·중요도 |
| P4 | 🔵 | Low | 영향이 작은 낮은 심각도·중요도 |

- 각 항목은 `F1`, `F2`… 순번, 우선순위(`🔴 P1`~`🔵 P4`, 이모지·텍스트 병기), 유형(`Confirmed`·`Hypothesis`)을 표기한다.
- `Confirmed`는 파일·줄·실행 출력 등 직접 근거를, `Hypothesis`는 발생 조건·추론 경로·확인 방법을 포함한다.
- 표준·기술 계약과 협업 관행을 개인 관행보다 높게 판정한다.
- 미실행·접근 불가 항목은 미검증 한계로 분리하고, 문제가 없으면 Finding을 만들지 않는다.

## Boundary

대상 자산을 수정하지 않고(읽기 전용), 개선 제안·런타임 Eval 주장·비신뢰 외부 코드 실행을 금지한다.
