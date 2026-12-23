# Swimlanes Diagram

> `swimlane-beta`는 새롭고 version-sensitive한 Mermaid type. 현재 syntax와 renderer 지원은 Mermaid 공식 문서와 target renderer에서 확인한다.

Process 순서와 **각 step의 책임 주체, responsibility handoff 지점**이 핵심이면 Swimlanes를 사용한다. Ownership이 덜 중요하면 regular Flowchart가 더 단순하고, exact message chronology가 핵심이면 Sequence Diagram이 더 직접적이다.

## Mermaid Model: Flowchart Semantics + Lane Layout

현재 Mermaid Swimlanes는 별도 relationship grammar 없이 **Flowchart parser, DB와 renderer semantics를 재사용해 swimlane layout을 적용**한다.

- node와 edge syntax/identity의 역할은 Flowchart와 같다.
- top-level `subgraph`는 lane으로 렌더링된다.
- lane은 ownership/partition을 보여주는 layout structure. 실제 owner 의미는 source가 뒷받침해야 한다.
- Flowchart feature가 parsing돼도 Swimlane layout에서 모든 advanced presentation이 똑같이 안정적이라 가정하지 않는다. Beta이므로 actual target render를 확인한다.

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

각 node는 실제 owner lane에 있다고 전제한다. Cross-lane edge는 responsibility가 바뀌는 handoff. artifact·message·condition이 해석에 중요하면 source-backed label로 표시한다.

## One Partition Criterion Per Level

한 diagram의 top-level lane은 단일 partition criterion을 사용한다.

- team 기준이면 모든 lane을 team/role ownership으로 나눈다.
- system 기준이면 모든 lane을 responsible system으로 나눈다.
- 같은 lane level에서 actor, internal team, process phase, status를 섞지 않는다.
- source상 joint ownership인 step은 배치 편의상 한 owner만 임의 선택하지 않는다. Primary owner convention을 명시하거나 companion table에 shared responsibility를 보존한다.
- phase를 lane으로 써도 되지만 ownership이 핵심이 아니면 regular Flowchart의 stage grouping이 더 직접적인지 먼저 검토한다.

## Lane Membership Is A Semantic Claim

Node의 lane 배치는 해당 step의 responsibility를 나타낸다.

- layout 때문에 node를 다른 lane으로 옮기지 않는다.
- 같은 task를 여러 lane에 복제해 shared ownership처럼 보이게 하지 않는다. 실제 process에서도 반복되는지 먼저 확인한다.
- lane label은 stable owner identity를 유지하고, display wording 변경과 owner 변경을 구분한다.
- top-level subgraph가 lane이므로 nested grouping이 두 번째 independent ownership axis를 만든다고 가정하지 않는다.

## Cross-Lane Handoffs

- cross-lane arrow 유무와 방향은 실제 process/handoff에 근거해야 한다.
- 문서, approval result, ticket, event 등 전달물이 중요하면 edge label에 남긴다.
- 다음 node가 다른 lane에 있다고 별도 coordination step을 발명하지 않는다.
- 같은 lane의 연속 step은 responsibility 유지를 보여주지만 조직 exclusivity나 sole accountability까지 뜻하진 않는다.
- handoff count를 team performance metric이나 friction score로 해석하지 않는다.

## Decisions Belong Where They Are Made

Decision node는 실제 decision authority가 있는 lane에 둔다.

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

- decision branch label은 실제 condition/outcome을 보존한다.
- reviewer가 승인하는데 engineering lane에 diamond를 두는 식으로 ownership을 단순화하지 않는다.
- retry/revision/rollback edge는 실제 process loop에만 둔다.
- decision authority가 joint/conditional이면 단일 lane에 숨기지 말고 rule/table 또는 separate approval model을 검토한다.

## Direction And Lane Order Are Presentation

`swimlane-beta` 뒤에 `TB`, `TD`, `BT`, `LR`, `RL` direction을 지정할 수 있다. 생략 시 current renderer는 `TB`를 사용한다.

- direction은 layout만 정한다. 실제 순서는 edge가 정한다.
- lane의 화면상 상하·좌우 순서를 organization hierarchy, priority, escalation level 또는 trust boundary로 해석하지 않는다.
- viewport 때문에 edge direction이나 lane owner를 바꾸지 않는다.
- direction 변경으로 cross-lane path가 읽기 어려우면 actual target render를 비교하고 필요시 process slice를 나눈다.

## Flowchart Shapes And Edge Styles

Swimlanes는 Flowchart-style node shape와 edge syntax를 지원한다.

- rectangle/circle/diamond 차이에 domain meaning이 있다면 source/local convention이 뒷받침해야 한다.
- dotted/thick edge를 handoff certainty, SLA 또는 severity로 임의 해석하지 않는다.
- stable node id를 사용하고 다른 task/entity에 같은 id를 재사용하지 않는다.
- advanced Flowchart styling/interaction이 핵심이면 beta Swimlane target에서 실제 렌더링과 trust boundary를 별도 검증한다.

## Viewport And Density

Lane과 cross-lane handoff가 늘면 arrow tracing 비용이 급증한다.

- 한 화면에서 handoff를 여러 번 되짚어야 하면 scenario, phase 또는 exception path별 split을 검토한다.
- lane 수를 줄이려고 실제 owner를 합치거나 cross-lane edge를 same-lane flow로 바꾸지 않는다.
- long process는 happy path와 exception/recovery path를 분리해도 되지만 split 간 owner·handoff term을 일치시킨다.
- portrait viewport 선호로 lane semantics를 훼손하지 않는다. Wide ownership interaction이 본질적이면 readability를 우선한다.

## Renderer-Sensitive Review

Swimlanes는 syntax validity와 **ownership/handoff fidelity**를 따로 검증한다.

1. Ownership/responsibility가 diagram 선택의 핵심인가.
2. 모든 top-level lane이 동일한 partition criterion을 사용하는가.
3. 각 node가 실제 responsible owner/system lane에 있는가.
4. Cross-lane edge가 실제 handoff이며 source/destination이 올바른가.
5. Handoff label이 필요한 artifact·condition을 보존하는가.
6. Decision node가 실제 decision authority lane에 있고 branch condition이 source-backed인가.
7. Layout 때문에 revision/rollback loop를 발명하지 않았는가.
8. Direction과 lane 화면 순서를 hierarchy·priority·chronology로 과해석하지 않았는가.
9. Flowchart-style shape/edge 표현을 ownership/status 사실로 간주하지 않았는가.
10. 실제 target의 beta renderer에서 lane placement, cross-lane edge, label이 읽히고 accessibility가 확보되는가.
11. Diagram이 너무 복잡하면 owner나 handoff 삭제 대신 scenario/phase별 split을 검토했는가.

문제가 있으면 lane 재배치로 책임을 맞추지 않는다. Source ownership model과 process handoff를 먼저 고친다.

## Portable Fallback

Target renderer가 Swimlanes를 미지원하면 **step order, owner/lane identity, decision authority와 cross-owner handoff**를 보존하는 grouped Flowchart 또는 ownership table로 전환한다. Exact message order가 핵심이면 Sequence Diagram을 사용한다.
