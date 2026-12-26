# Swimlanes Diagram

> `swimlane-beta`는 새롭고 version-sensitive한 Mermaid type. 현재 syntax와 renderer 지원은 Mermaid 공식 문서와 target renderer에서 확인한다.

절차 순서와 **단계별 책임자·인계 지점**이 핵심이면 Swimlanes를 쓴다. 책임이 부차적이면 Flowchart가 간단하다. 정확한 메시지 순서에는 Sequence Diagram이 적합하다.

## Mermaid Model: Flowchart Semantics + Lane Layout

현재 Swimlanes는 별도 관계 문법 없이 **Flowchart의 파서·DB·렌더러를 같은 의미로 재사용해 lane별로 배치**한다.

- 노드·간선의 문법과 식별 방식은 Flowchart와 같다.
- 최상위 `subgraph`가 lane이 된다.
- lane은 책임·구획을 표시한다. 책임자는 원문에 근거해야 한다.
- 베타에서는 파싱돼도 고급 Flowchart 표현이 불안정할 수 있다. 대상 출력을 확인한다.

## Basic: Ownership Handoffs

```mermaid
swimlane-beta
    subgraph customer [Customer]
        request[Request service]
        receive[Receive update]
    end

    subgraph support [Support]
        triage[Triage request]
        answer[Send answer]
    end

    subgraph engineering [Engineering]
        investigate[Investigate issue]
        fix[Prepare fix]
    end

    request -->|Request received| triage
    triage -->|Known issue| answer
    triage -->|Code change required| investigate
    investigate --> fix --> answer
    answer --> receive
```

각 노드가 실제 담당자의 lane에 있다고 가정한다. lane 간 간선은 인계를 뜻한다. 중요한 전달물·메시지·조건은 원문에 근거해 레이블에 적는다.

## One Partition Criterion Per Level

최상위 lane은 한 기준으로 나눈다.

- 팀 기준이면 담당 팀·역할별로 구분한다.
- 시스템 기준이면 담당 시스템별로 구분한다.
- 같은 수준에 행위자·내부 팀·절차 단계·상태를 섞지 않는다.
- 공동 책임자를 임의로 한 명만 고르지 않는다. 주 담당자 표기 규칙을 밝히거나 표에 공동 책임을 남긴다.
- 단계별 lane도 허용한다. 책임이 부차적이면 Flowchart 단계별 묶음이 더 직접적인지 먼저 검토한다.

## Lane Membership Is A Semantic Claim

노드의 lane은 단계별 책임을 뜻한다.

- 배치 때문에 노드를 다른 lane으로 옮기지 않는다.
- 작업을 여러 lane에 복제해 공동 책임을 암시하지 않는다. 실제 반복 여부부터 확인한다.
- 레이블은 책임자를 일관되게 식별한다. 명칭 변경과 책임자 변경을 구분한다.
- 최상위 subgraph가 lane이다. 중첩 그룹을 별도의 책임 축으로 단정하지 않는다.

## Cross-Lane Handoffs

- 실제 절차·인계에 맞춰 lane 간 화살표 유무와 방향을 정한다.
- 전달물이 중요하면 간선 레이블에 문서·승인 결과·티켓·이벤트 등을 적는다.
- 다음 노드의 lane이 다르다고 조율 단계를 만들지 않는다.
- 같은 lane의 연속 단계는 담당이 같다. 조직의 독점 권한·단독 책임까지 뜻하지 않는다.
- 인계 횟수를 팀 성과나 마찰 점수로 보지 않는다.

## Decisions Belong Where They Are Made

결정 노드는 실제 결정권자의 lane에 둔다.

```mermaid
swimlane-beta
    accTitle: Data incident recovery governance
    accDescr: Operations packages evidence, engineering proposes and executes recovery, review approves risk, and audit records the outcome.

    subgraph operations [Operations]
        detect[Detect incident]
        triage[Triage impact]
        verify[Verify service recovery]
        close[Close incident]
    end

    subgraph engineering [Engineering]
        investigate[Investigate cause]
        plan[Prepare recovery plan]
        execute[Execute recovery]
        rollback[Rollback change]
    end

    subgraph review [Review]
        assess{Risk acceptable?}
        release{Recovery verified?}
    end

    subgraph audit [Audit]
        record[Record evidence and decision]
    end

    detect --> triage
    triage -->|Evidence package| investigate
    investigate --> plan
    plan -->|Recovery proposal| assess
    assess -->|Revise| investigate
    assess -->|Approved plan| execute
    execute -->|Execution result| verify
    verify -->|Healthy| release
    verify -->|Regression| rollback
    rollback -->|Rollback evidence| investigate
    release -->|Approved closure| record --> close
    release -->|More evidence required| verify
```

- 분기 레이블에 실제 조건·결과를 남긴다.
- reviewer가 승인한다면 engineering lane에 diamond를 두는 식으로 책임을 단순화하지 않는다.
- 재시도·수정·rollback 간선은 실제 반복 경로에만 둔다.
- 공동·조건부 결정권을 한 lane에 숨기지 않는다. 규칙·표·별도 승인 모델을 검토한다.

## Direction And Lane Order Are Presentation

`swimlane-beta` 뒤에 `TB`, `TD`, `BT`, `LR`, `RL`을 지정할 수 있다. 현재 기본값은 `TB`다.

- 방향 설정은 배치를, 간선은 실제 순서를 정한다.
- lane 위치를 조직 서열·우선순위·escalation 수준·신뢰 경계로 보지 않는다.
- 화면에 맞추려고 간선 방향이나 책임자를 바꾸지 않는다.
- 방향 변경으로 lane 간 경로가 모호해지면 대상 출력을 비교한다. 필요하면 절차를 나눈다.

## Flowchart Shapes And Edge Styles

Flowchart의 노드 모양과 간선 문법을 지원한다.

- 사각형·원·마름모의 의미는 원문이나 자체 규칙에 근거해야 한다.
- 점선·굵은 선을 인계 확실성·SLA·심각도로 단정하지 않는다.
- 노드마다 고정 ID를 쓴다. 다른 작업·개체에 재사용하지 않는다.
- 고급 스타일·상호작용이 핵심이면 베타 환경에서 출력과 신뢰 경계를 따로 검증한다.

## Viewport And Density

lane과 인계가 늘면 화살표 추적이 어려워진다.

- 한 화면에서 인계를 거듭 되짚으면 시나리오·단계·예외 경로별 분할을 검토한다.
- lane을 줄이려고 책임자를 합치거나 인계를 내부 흐름으로 바꾸지 않는다.
- 긴 절차는 정상·예외·복구 경로로 나눠도 된다. 책임자·인계 용어는 통일한다.
- 세로 화면에 맞춰 lane 의미를 바꾸지 않는다. 폭이 필요하면 가독성을 우선한다.

## Renderer-Sensitive Review

문법과 **책임·인계의 정확성**을 따로 검증한다.

1. 유형 선택에서 책임의 중요성
2. 최상위 lane의 분류 기준 일치 여부
3. 노드별 담당자·시스템의 lane 일치 여부
4. lane 간 간선의 인계 근거와 출발·도착 일치 여부
5. 인계 레이블의 전달물·조건 보존 여부
6. 결정권자와 결정 노드의 lane 일치, 분기 조건의 근거
7. 배치용 수정·rollback 반복 경로 유무
8. 방향·lane 순서를 서열·우선순위·시간 순서로 오인할 여지
9. Flowchart 모양·간선을 책임·상태로 오인할 여지
10. 대상 베타 환경의 lane 배치·인계 간선·레이블 가독성과 접근성
11. 복잡할 때 책임자·인계 삭제 대신 시나리오·단계별 분할 검토

lane 재배치로 책임을 맞추지 않는다. 원문의 책임 구조와 인계부터 바로잡는다.

## Portable Fallback

Swimlanes 미지원 시 **단계 순서·책임자와 lane 식별 정보·결정권·책임자 간 인계**를 담은 그룹형 Flowchart나 책임표를 쓴다. 정확한 메시지 순서에는 Sequence Diagram을 쓴다.
