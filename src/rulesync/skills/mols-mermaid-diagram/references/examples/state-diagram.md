# State Diagram

> `stateDiagram-v2` 현재 syntax와 renderer behavior는 target renderer와 Mermaid 공식 문서에서 확인한다.

한 개체·시스템의 **현재 유한 상태와 전이 사건·조건**이 핵심이면 State Diagram을 쓴다. 절차·작업 순서를 상태로 바꾸지 않는다.

```mermaid
stateDiagram-v2
    [*] --> Detected
    Detected --> Investigating
    Investigating --> Mitigated: risk reduced
    Investigating --> Escalated: evidence missing
    Mitigated --> Resolved
    Resolved --> [*]
```

상태는 지속되는 조건·모드다. `Investigating`이 단순히 “조사한다”는 작업이면 Flowchart/Swimlanes가 더 정확할 수 있다.

## State Identity And Transition Evidence

ID와 표시 설명을 구분한다. 같은 상태는 한 ID를 쓴다.

- 원문에서 허용하거나 관찰한 전이만 그린다.
- 미관을 위해 지름길·재시도·복구·종료 전이를 추가하지 않는다.
- 전이 레이블은 원문의 사건·guard·결과 등만 담는다. Mermaid는 event/guard/action 형식을 검증하지 않는다.
- 범위가 다른 동명 상태는 합치지 말고 구분한다.
- 전이 그래프가 허용된 이동을 정한다. 선언·표시 위치는 순서·빈도·심각도를 뜻하지 않는다.

## Initial And Final Pseudostates Are Semantic

`[*]`는 시작·종료 의사 상태다. 배치용이 아니다.

- 최상위 `[*] --> State`는 생명주기의 첫 진입이다.
- `State --> [*]`는 해당 생명주기의 종료다.
- 복합 상태 안의 `[*]`는 **해당 범위의 진입·종료**다. 시스템 전체와 다를 수 있다.
- 원문에서 시작·종료가 불확실하면 `[*]`를 넣지 않는다.
- 진입·이탈이 여럿이라 표기가 모호하면 상태 전이 표를 병행한다.

## Choice, Fork And Join Are Strong Claims

Choice·fork/join·동시성은 상태 머신 동작이다. 장식용이 아니다.

```mermaid
stateDiagram-v2
    state evidence_check <<choice>>
    [*] --> Received
    Received --> evidence_check
    evidence_check --> Rejected: incomplete
    evidence_check --> Approved: complete

    state Approved {
        [*] --> dispatch
        state dispatch <<fork>>
        dispatch --> BackfillActive
        dispatch --> AuditActive
        BackfillActive --> synchronize
        AuditActive --> synchronize
        state synchronize <<join>>
        synchronize --> Verified
        Verified --> [*]
    }

    Rejected --> [*]
    Approved --> [*]
```

원문이 `BackfillActive`와 `AuditActive`를 동시 상태로 정의했다고 가정한다. 병렬 작업 절차만 있다면 Flowchart/Sequence가 더 정확할 수 있다.

- `<<choice>>`는 조건별 전이를 고른다. 원문에 guard가 없으면 분기 레이블을 만들지 않는다.
- `<<fork>>`는 한 흐름을 동시 경로로 나눈다. 순서 미지정은 동시성을 뜻하지 않는다.
- `<<join>>`은 동시 경로를 동기화한다. 배치용 노드로 간선을 모으지 않는다.
- 복합 상태의 `--`는 직교 동시 영역을 나눈다. 섹션 구분용이 아니다.
- Choice/fork/join에 업무 상태의 기간·책임·지속성을 부여하지 않는다.

## Composite State Scope Must Be Preserved

생명주기나 상태 범위가 실제로 중첩되면 복합 상태를 쓴다.

```mermaid
stateDiagram-v2
    [*] --> Intake

    state Intake {
        [*] --> Received
        Received --> Validated
        Validated --> [*]
    }

    Intake --> Processing: accepted

    state Processing {
        [*] --> Running
        Running --> Completed: result accepted
        Completed --> [*]
    }

    Processing --> Archived: processing complete
    Archived --> [*]
```

원본 모델에 복합 상태 `Intake`와 `Processing`, 상위 전이가 모두 있다고 가정한다.

- 서로 다른 복합 상태의 **하위 상태 간 직접 전이는 금한다.** Mermaid도 지원하지 않는다.
- 임의로 하위 전이를 상위 전이로 바꾸지 않는다. 상위 전이는 별도 근거가 필요하다.
- 배치용 복합 상태로 중첩 생명주기를 암시하지 않는다.
- 내부 종료와 상위 복합 상태 이탈을 같은 사건으로 단정하지 않는다.

## Splitting Overview And Detail

상태·전이가 많으면 **복합 상태나 생명주기 주제**별로 개요와 상세를 나눈다.

개요에는 원문의 복합 상태와 상위 전이만 담는다.

```mermaid
stateDiagram-v2
    [*] --> Intake
    Intake --> Processing: accepted
    Processing --> Archived: processing complete
    Archived --> [*]
```

Processing detail:

```mermaid
stateDiagram-v2
    [*] --> Running
    Running --> Completed: result accepted
    Completed --> [*]
```

- 하위 전이를 빼도 상위 전이를 지어내지 않는다.
- 상세의 `[*]`는 복합 상태의 진입·종료다. 전체로 확대하지 않는다.
- 이름이 같아도 개요·상세별 수준과 범위를 밝힌다.
- 분할로 복구·종료 경로가 빠져 해석이 과해지지 않았는지 확인한다.
- 전이가 상태 수의 약 2배를 크게 넘으면 분할을 검토한다. 유효성 한도는 아니다.

## State Versus Process

- **State Diagram**: 개체의 현재 상태와 가능한 전이
- **Flowchart/Swimlanes**: 행동·절차·결정·인계 순서
- **Sequence Diagram**: 참여자 간 메시지의 시간 순서
- **Timeline**: 시점이 명시된 사건 순서

작업명을 상자에 넣을 수 있어도 모든 절차를 상태 머신으로 만들지 않는다.

## Layout And Renderer Review

방향·레이아웃 엔진은 표시용이다.

- `LR`/`TB`는 생명주기 방향이나 인과 강도를 뜻하지 않는다.
- 화면에 맞춰 중첩·전이 구조·동시성을 바꾸지 않는다.
- 렌더러·호스트별로 달라질 수 있는 세부 배치에 의존하지 않는다.
- 주석 위치·스타일이 핵심이면 대상 출력을 확인하거나 글·표로 명시한다.

## Renderer-Sensitive Review

문법과 **상태 머신의 정확성**을 따로 검증한다.

1. 노드별 실제 상태와 단순 작업 구분
2. 전이별 원문 근거와 임의 지름길·재시도·종료 경로 유무
3. 전이 레이블을 형식적 guard/action보다 강하게 해석할 위험
4. 최상위·복합 상태별 `[*]` 범위
5. Choice/fork/join·동시 영역과 실제 동작 일치 여부
6. 복합 상태의 중첩 생명주기 근거
7. 서로 다른 복합 상태의 하위 상태 간 직접 전이 유무
8. 분할 후 상위 전이·진입과 종료 범위·복구 경로 보존 여부
9. 위치·방향을 시간 순서·빈도·심각도로 오인할 여지
10. 절차가 핵심일 때 Flowchart 대신 State Diagram을 쓰는 오류

완성도를 위해 상태·전이를 만들지 않는다. 생명주기 범위부터 좁히거나 절차도·표로 바꾼다.

## Portable Fallback

State Diagram 지원이 불안정하면 **상태 ID·허용 전이·trigger/조건·시작과 종료 범위·복합 상태 소속**을 담은 상태 전이 표를 쓴다. 행동 순서가 핵심이면 Flowchart/Swimlanes를 쓴다.
