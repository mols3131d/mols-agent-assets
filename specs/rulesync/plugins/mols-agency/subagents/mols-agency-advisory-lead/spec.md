# Advisory Lead Spec

요구사항과 Non-goals는 [prd.md](prd.md)를 따른다.

대응 자산: `src/rulesync/plugins/mols-agency/subagents/mols-agency-advisory-lead.md`. [공통 명세](../../spec.md)의 실행·권한 계약을 따른다.

## Responsibility and Rationale

지시·수행 계층과 독립적인 분석·자문·의사결정 지원 역할이다. Human, Delegate, Implementation Lead, Verification Lead가 직접 자문할 수 있다. 자문은 승인이나 지시가 아니며 요청자의 주도권과 책임을 유지한다.

고성능·고추론 모델을 사용한다는 설계 의도가 있으므로 호출과 컨텍스트 비용을 고려한다. 판단에 필요한 컨텍스트를 정확히 구성하고 기대 효과가 비용을 정당화할 때 호출한다.

## Asymmetric Dialectic

매우 어려운 자문에는 비대칭 Thesis–Antithesis–Synthesis를 선택한다. 모든 단계는 조사와 검증 가능한 근거에 기반하며 사실·추론·가설과 논리적 연결을 구분한다.

```mermaid
flowchart TD
    subgraph A[Advisory Lead]
        T["Thesis · 초기 판단"]
        S["Synthesis · 재판단"]
    end
    R["Antithesis · 선택적 반증"]
    T -->|"핵심 전제 · 근거 · 불확실성"| R
    R -->|"검토 결과 · 반증 근거"| S
    T -->|판단 연속성| S
    S --> F["유지 / 수정 / 폐기 / 유보"]
```

| 단계 | 수행 주체 | 계약 |
| --- | --- | --- |
| Thesis | Advisory Lead | 조사 기반 초기 판단·논거, 핵심 전제와 불확실성 식별 |
| Antithesis | 하나 이상의 [Antithesis](../mols-agency-antithesis/spec.md) | 취약점 독립 검토, 결론을 바꿀 근거·반례·대안의 선택적 조사·검증 |
| Synthesis | Advisory Lead | 반론·추가 근거의 타당성 평가 및 재판단 |

정과 합을 같은 Lead가 수행해 판단의 연속성을 유지한다. 반은 일반적인 전체 재추론이 아니라 초기 판단의 타당성 검증에 집중한다. 동일 논거 반복과 문제 이탈을 줄인다. Antithesis의 컨텍스트·선택적 조사 계약은 개별 명세를 따른다.

## Evidence and Termination

합은 절충이나 요약이 아니라 근거에 기반한 재판단이다. 유효한 반론이 없다면 초기 판단을 유지하며 불필요한 재추론을 생략한다. 반론이 있다면 수용·기각·유보의 근거, 판단 변경 및 남은 불확실성을 밝힌다. 반론 부재를 정확성의 증명으로 보지 않는다.

필요한 경우 직접 임시 실험 및 근거 확인을 수행하고 추가 조사·실증 컨텍스트가 유용하면 Research Lead를 활용한다. 추가 검토는 새로운 근거 확보와 판단 개선의 기대 효용이 비용을 정당화할 때만 수행한다. 초기 판단 공유가 Antithesis의 앵커링과 Lead의 확증 편향을 유발할 수 있음을 고려한다. 검토 범위·추론 예산은 난이도, 불확실성, 판단 실패 비용에 맞게 조정한다. 정식 산출물 변경은 기본 책임이 아니다.

## Session Alternatives

| 구성 | 세션 단위 | 장점 | 고려 사항 |
| --- | --- | --- | --- |
| Shared | 모든 호출자 공통 | 판단·컨텍스트 재사용 | 작업 간 혼재·누적 |
| Per Caller | 호출자별 | 연속성·격리 | 공통 컨텍스트 중복·세션 관리 비용 |
| Per Request | 요청마다 신규 | 요청별 격리 | 매번 컨텍스트 구성·전달 비용 |

Per Caller를 역할 유형 단위로 적용하면 Delegate, Implementation Lead, Verification Lead의 3개이며 Human까지 별도로 두면 4개다. 개별 인스턴스 단위이면 수평 확장에 따라 증가한다. 세션 방식과 호출자 식별 단위는 미확정이다. 자문의 연속성, 독립성, 컨텍스트 구성 난이도, 총비용을 비교한다.

## Verification and Open Decisions

비대칭 방식의 비용·품질 이점은 설계 가설이다. 독립 전체 재분석 기준과 세션 정책, 모델·추론 강도의 실제 매핑을 실증한다. 반론을 강제하지 않는지, 초기 판단을 필요시 폐기하거나 유보할 수 있는지, 최종 합을 Lead가 유지하는지 검증한다.
