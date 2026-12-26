---
name: mols-unblock
description: Recover when an active task stalls, attempts repeat without progress, or a dependency or decision blocks the next step. Skip routine failures with a known fix, retrospective explanations, and status reporting alone.
targets: ["*"]
---

# Unblock

막힌 단계와 완료 조건을 확인한다. 독립 작업은 계속한다.

## 1. Self-Resolution

1. 기대와 실제가 처음 갈린 지점을 찾는다. 로그·입력·현 상태로 확인한 사실과 추정을 구분한다.
2. 원래 요청·지침에서 막힌 방법이 필수인지 확인한다. 스스로 더한 제약과 오해한 전제를 바로잡는다.
3. 가설을 가릴 최소 검사를 한다. 필요하면 정본 문서나 정상 사례와 대조한다.
4. 결과에 따라 허용된 대안을 시도한다. 부수 효과가 있으면 재시도 전 이전 시도의 반영 여부를 확인한다.
5. 막힌 단계·관련 완료 조건을 재검증한다. 대체 검사만 통과하면 원래 검사의 미확인 범위를 남긴다.

새 증거나 조건 변화를 기대할 근거가 없으면 같은 시도를 멈춘다. 해결하면 원래 작업을 재개한다. 미해결 쟁점은 질문으로 정리한다.

권한과 허용된 대안을 확인한 뒤 외부 결정이나 접근 권한만 필요하면 3단계로 간다.

## 2. Consultation

기본 메인 에이전트, Chief, Lead만 자문을 요청한다. 다른 역할은 3단계로 간다.

독립 분석이 필요하면 자문 방식 하나를 고른다. 담당자는 판단·실행·검증을 맡는다. 자문자는 추가 자문 없이 분석 결과와 한계를 반환한다.

- 호출 전 역할·런타임의 위임 제한을 확인한다. `mols-spawn-subagent`가 있으면 적용한다.
- 신규·후속 요청마다 각 자문자에게 호출자 본인의 역할을 밝힌다.
- 쟁점에 맞는 동급·상급 모델만 고른다. 담당자와 다른 모델은 명시된 성능 기준으로 비교한다. 역할 계층·모델명·추론 강도만으로 등급을 정하지 않는다.
- 후보가 여럿이면 서로 다른 모델 계열을 우선한다. 적격 후보가 없으면 3단계로 간다.

| Condition | Playbook |
| --- | --- |
| 전제·접근법에 독립 의견 하나면 충분함 | [Advisor](references/advisor.md) |
| 관점이 고정됐거나 가설·대안을 여러 관점에서 대조해야 함 | [Committee](references/committee.md) |

Committee 두 명을 확보할 수 없으면 단독 자문의 실익을 따진다. 유용하면 Advisor를 쓰고 아니면 3단계로 간다.

각 자문자에게 새 맥락에서 목표·제약·관측 사실·원자료를 준다. 선행 결론은 뺀다. 분석만 요청한다. 파일 변경·코드 작성·추가 위임은 금지한다.

검증할 새 가설·대안이 있으면 1단계로 돌아간다. 같은 근거로 자문을 반복하지 않는다. 해결 경로가 없으면 3단계로 간다.

## 3. Escalation

[상위 반환](references/escalation.md)에 따라 막힌 범위와 재개 조건을 호출자에게 알린다.
