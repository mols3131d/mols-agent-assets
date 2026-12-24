---
name: mols-unblock
description: >-
  Recover when an active task stalls, attempts repeat without progress,
  or a dependency or decision blocks the next step. Skip routine failures
  with a known fix, retrospective explanations, and status reporting alone.
targets: ["*"]
---

# Unblock

막힌 단계와 영향을 받는 완료 조건을 특정한다. 독립적으로 진행할 수 있는 작업은 계속한다.

## 1. Self-Resolution

[자력 해결](references/self-resolution.md)로 진행 경로를 찾는다. 장애가 해소되면 원래 작업을 재개한다.
기존 권한과 허용된 대안을 확인한 뒤에도 외부 결정이나 접근 권한만 필요하면 3단계로 간다.

## 2. Consultation

독립 분석으로 풀 수 있는 쟁점이 남으면 필요한 관점에 따라 자문 방식을 하나 고른다.
자문을 받은 담당자가 판단·실행·검증을 책임진다. 자문 중인 에이전트는 추가 자문 없이 분석 결과와 한계를 반환한다.

- 호출 전에 역할과 런타임의 위임 제한을 확인한다. `mols-spawn-subagent`가 있으면 해당 기준을 적용한다.
- 쟁점에 적합하고 담당자와 동급 또는 상급인 모델만 선택한다. 동일 모델이나 명시된 성능 비교 기준을 근거로 삼는다. 역할 계층, 모델명, 추론 강도만으로 서로 다른 모델의 성능을 서열화하지 않는다.
- 후보가 여럿이면 서로 다른 모델 계열을 우선한다. 적격 후보가 없으면 3단계로 간다.

| Condition | Playbook |
| --- | --- |
| 한 가지 전제나 접근법을 독립적으로 검토하면 충분함 | [Advisor](references/advisor.md) |
| 같은 관점에 갇혔거나 여러 관점에서 가설·대안을 대조해야 함 | [Committee](references/committee.md) |

Committee에 필요한 두 명을 확보할 수 없으면 단독 자문의 실익을 판단한다. 실익이 있으면 Advisor를 쓰고 없으면 3단계로 간다.
각 자문자에게 새 맥락에서 목표, 제약, 관측 사실과 원자료를 제공한다. 선행 결론은 제외한다.
분석만 요청하고 파일 변경, 코드 작성과 추가 위임을 금지한다.

검증할 새 가설이나 대안이 생기면 1단계로 돌아간다. 같은 근거로 자문을 반복하지 않는다.
해결 경로가 남지 않으면 3단계로 간다.

## 3. Escalation

[상위 반환](references/escalation.md)에 따라 막힌 범위와 재개 조건을 호출자에게 전달한다.
