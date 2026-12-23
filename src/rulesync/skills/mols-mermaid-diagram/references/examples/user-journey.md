# User Journey

> `journey`의 현재 syntax와 renderer 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

목표 달성 과정의 **ordered journey step**과 각 step의 **1–5 experience score**를 함께 읽는 게 핵심이면 `journey`를 사용한다. Source가 actor participation도 제공하면 task에 표현할 수 있다. Actor 목록은 선택 필수 조건이 아니다.

Journey syntax는 task마다 score를 요구한다. Source 근거 없이 diagram을 채우려 `3` 같은 값을 만들지 않는다. 경험 점수 없이 절차·handoff만 설명하면 Flowchart/Swimlanes를, actor별 정량 비교가 핵심이면 source table이나 chart를 사용한다.

## Basic: Source-Backed Journey

```mermaid
journey
    title Incident review journey
    section Detect
        Receive alert: 3: Operator
        Open evidence: 4: Operator
    section Decide
        Understand impact: 2: Operator
        Approve recovery: 4: Operator
    section Resolve
        Confirm result: 5: Operator
```

예제는 source가 `Detect → Decide → Resolve` 순서와 각 task의 1–5 score를 뒷받침한다고 전제한다. 낮은 score만으로 원인, severity, 개선 우선순위를 추론하지 않는다.

## Score Semantics

Mermaid Journey score는 task당 숫자 하나이며 공식 syntax 범위는 **1–5**다.

- 해석에 필요하면 score basis가 survey, interview coding, workshop rating, 명시적 editorial assessment 중 무엇인지 diagram 밖에서 밝힌다.
- Source, scale, 시점이 다른 score를 같은 1–5 척도처럼 섞지 않는다.
- `1 → 5` 변화만으로 recovery, causal improvement, intervention 효과를 주장하지 않는다.
- 평균, 추세, 분산, actor별 정량 비교가 핵심이면 Journey task score를 통계처럼 재사용하지 말고 원자료와 chart/table을 사용한다.
- Mermaid parser의 숫자 허용을 score validity로 간주하지 않는다. 최종 review에서 모든 score가 source-backed 1–5인지 확인한다.

## Actor Participation Is Not Ownership

Task 뒤 actor 목록은 optional **participant annotation**이다. 목록만으로 accountable owner, 승인 권한, handoff direction, 책임 비율을 만들지 않는다.

```mermaid
journey
    title Governed data access journey
    section Request
        Describe business need: 4: Analyst
        Classify requested data: 2: Analyst, Steward
    section Review
        Check sensitivity: 3: Steward, Security
        Resolve policy exception: 1: Analyst, Security
        Approve conditions: 4: Security
    section Provision
        Create scoped role: 3: Platform
        Verify least privilege: 2: Platform, Security
    section Use
        Run first query: 5: Analyst
        Confirm usable access: 5: Analyst, Platform
```

한 task에 여러 actor가 있어도 **score는 actor별 점수가 아니라 task 하나에 붙는 단일 score**다. 같은 순간 Analyst `2`, Security `4`처럼 경험이 다르면 한 task의 actor list로 압축하지 않는다. Task를 source-backed 관점별로 나누거나 actor × step table/chart로 전환한다.

## Order And Sections

Journey declaration order가 step 읽는 순서를 정한다. Source가 순서를 뒷받침할 때만 ordered journey로 표현한다.

- `section`은 같은 journey phase의 task를 묶는다. Section 자체는 조직 boundary, ownership lane, system component를 뜻하지 않는다.
- Renderer의 activity line과 arrow는 journey progression을 보여준다. 인접 task 사이의 dependency, causality, trigger를 자동으로 만들지 않는다.
- Task width나 visual spacing을 elapsed time, effort, 중요도로 읽지 않는다.
- Source가 일부 step 선후만 밝히고 total order를 확정하지 않으면 임의로 순서를 만들지 않는다. Parallel/alternative path가 핵심이면 Flowchart나 Swimlanes를 검토한다.
- as-is와 to-be journey 비교 시 한 diagram에 실제/제안 task를 섞어 현재 사실처럼 보이게 하지 않는다. 별도 diagram이나 명시적 비교 table이 더 안전하다.

## Viewport And Density

Journey는 task가 늘수록 가로 폭이 커지고 actor가 늘수록 legend 부담도 커진다.

- 상위 [Mermaid Diagram Reference](../mermaid-diagrams.md)의 Journey readability budget에 도달하면 phase별 split을 검토한다.
- 폭을 줄이려 실제 journey step이나 source-backed actor를 삭제하지 않는다.
- 긴 task label은 핵심 행동만 남기고 rationale·evidence는 companion prose로 옮긴다.
- actor color, legend order 등 renderer presentation을 responsibility나 score semantics로 사용하지 않는다.

## Renderer-Sensitive Review

Journey syntax validity와 **experience-model fidelity**를 따로 검증한다.

1. 모든 task가 source-backed journey step이고 실제 순서가 확인됐는가.
2. 모든 score가 1–5 범위이고 해석 basis가 같은가.
3. Source에 없는 score를 diagram에 맞추려 만들지 않았는가.
4. 표시한 actor가 source-backed participant이며 ownership/authority/handoff로 과해석하지 않았는가.
5. 여러 actor가 붙은 task의 단일 score를 actor별 score처럼 보이게 하지 않았는가.
6. Section을 phase grouping을 넘어 조직·system boundary로 사용하지 않았는가.
7. Activity line과 score 변화만으로 dependency, recovery, causality를 주장하지 않았는가.
8. 정량 비교가 핵심인데 Journey score로 chart를 대신하지 않았는가.
9. Task와 actor가 많아 읽기 어려우면 downscale보다 phase split을 검토했는가.

문제가 있으면 Journey syntax에 맞추려 점수나 actor를 채우지 않는다. 먼저 source evidence와 representation choice를 고친다.

## Portable Fallback

Target renderer가 Journey를 지원하지 않거나 source가 1–5 score를 뒷받침하지 못하면 **phase, step order, score basis와 source-backed actor participation**을 필요한 만큼 보존하는 table로 전환한다. Score가 불필요하고 process flow가 핵심이면 Flowchart/Swimlanes를 사용한다.
