# Advisory Lead Spec

[PRD](prd.md) · [Agency Spec](../mols-agency/spec.md) · [Source](../../../../src/rulesync/subagents/mols-agency-advisory-lead.md)

## Asymmetric Dialectic

매우 높은 난이도의 자문에서는 비대칭 Thesis–Antithesis–Synthesis를 적용한다. 초기 분석과 최종 재판단은 직접 수행하며 필요한 쟁점에 한해 하나 이상의 [Antithesis](../mols-agency-antithesis/spec.md)를 호출할 수 있다. 반증이 필요하지 않은 일반 자문은 직접 판단한다.

```mermaid
flowchart TD
    subgraph A[Advisory Lead]
        T["Thesis · 초기 판단"]
        S["Synthesis · 재판단"]
    end
    R["Antithesis · 선택적 반증 (0..*)"]
    T -->|"핵심 전제 · 근거 · 불확실성"| R
    R -->|"검토 결과 · 반증 근거"| S
    T -->|판단 연속성| S
    S --> F["유지 / 수정 / 폐기 / 유보"]
```

Thesis는 조사 기반 초기 논거와 결정적 전제·trade-off·불확실성 및 판단을 바꿀 조건을 식별하여 반증할 대상을 좁힌다. Antithesis의 구체적인 입력·검토 방식은 해당 명세가 소유한다. 정과 합을 같은 Lead에 유지하여 판단 연속성을 확보하고, 전체 재추론 대신 결론에 영향을 주는 반증으로 중복 논거·문제 이탈을 줄인다.

Synthesis는 가장 강한 합리적 반론과 추가 근거에 기초한 재판단이다. 유효한 내용을 보존하고 실패한 전제·주장을 폐기하며, 필요한 경우 기존 문제 정의나 대안을 재구성한다. 유효한 반론이 없다면 불필요한 재추론 없이 초기 판단을 유지할 수 있다. 합의·투표·확신은 근거가 아니다. 결과에는 판단 변경의 이유와 적용 한계, 중요한 미해결 쟁점 및 재검토 조건을 남긴다.

필요한 근거를 직접 확인하고 추가 조사·실증 컨텍스트가 유용하면 [Research Lead](../mols-agency-research-lead/spec.md)를 활용한다. 초기 판단의 공유는 비용을 줄일 수 있지만 Antithesis의 앵커링과 Lead의 확증 편향을 유발할 수 있다. 판단에 필요한 컨텍스트는 자문 목적에 맞게 구성한다. 검토 범위·추론 예산은 난이도·불확실성·판단 실패 비용에 따라 결정한다. 판단에 필요한 근거의 충족 여부를 먼저 평가하고, 새로운 근거 확보 또는 판단 개선의 기대 효용이 추가 비용을 정당화할 때만 추가 검토를 수행한다. 근거가 충분하지 않다면 비용을 이유로 확정적 결론을 내리지 않고 판단 한계를 명시하거나 유보한다.

## Session Alternatives

| 구성 | 세션 단위 | 장점 | 고려 사항 |
| --- | --- | --- | --- |
| Shared | 모든 호출자 공통 | 판단·컨텍스트 재사용 | 작업 간 혼재·누적 |
| Per Caller | 호출자별 | 연속성·격리 | 중복 컨텍스트·관리 비용 |
| Per Request | 요청마다 신규 | 요청별 격리 | 반복적인 컨텍스트 구성·전달 |

Per Caller를 역할 유형별로 적용하는 예에서는 Delegate, Implementation Lead, Verification Lead, Research Lead의 4개이며 Human까지 분리하면 최대 5개다. 개별 인스턴스 단위로 적용하면 수평 확장에 따라 증가한다. 세션 방식과 호출자 식별 단위는 미확정이다.

## Verification

비대칭 방식의 비용·품질 개선은 검증할 가설이다. [Antithesis의 독립 재분석 기준](../mols-agency-antithesis/spec.md#selective-falsification)에 따른 반증 결과를 활용하여 자문의 연속성·독립성·컨텍스트 구성 난이도·총비용과 모델·추론 강도 매핑을 비교한다. 반증에 따라 초기 판단을 수정·폐기·유보하거나 더 적절한 framing으로 재구성할 수 있고 최종 합을 Lead가 유지하는지 확인한다.
