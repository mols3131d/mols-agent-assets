# Wardley Map

> `wardley-beta` 현재 syntax와 target renderer 지원은 Mermaid 공식 문서에서 확인한다. Wardley Mapping 의미는 Mermaid 문법보다 Wardley Mapping domain model을 우선한다.

**누구의 어떤 need를 충족하고, value chain 내 capability가 어떻게 상호 의존하며, 각 capability가 evolution axis 어디에 있는가**를 함께 분석할 때 Wardley Map을 사용한다. Runtime architecture, generic dependency graph, project roadmap 또는 임의 2D positioning chart로 사용하지 않는다.

## Basic: Value Chain And Evolution

```mermaid
wardley-beta
    title Data Product Value Chain

    anchor Analyst [0.95, 0.90]
    component Trusted Dataset [0.82, 0.72]
    component Transformation [0.62, 0.55]
    component Source Data [0.42, 0.80]
    component Compute [0.20, 0.92]

    Analyst -> Trusted Dataset
    Trusted Dataset -> Transformation
    Transformation -> Source Data
    Transformation -> Compute
```

예제는 Analyst를 anchor로 두고 아래 capability가 위 capability를 실현하는 dependency chain을 가진 source-backed strategic model을 전제한다. Edge를 runtime call, network connection 또는 execution order로 읽지 않는다.

## Coordinate Semantics

Mermaid Wardley coordinate는 일반 `(x, y)`가 아닌 **`[visibility, evolution]`** 순서다.

- 첫 값 `visibility`: `0.0–1.0`, 위로 갈수록 user/value-chain에서 더 visible하다.
- 둘째 값 `evolution`: `0.0–1.0`, 오른쪽으로 갈수록 더 evolved/industrialised하다.
- `0.62`, `0.55` 등은 정밀 측정값처럼 보이므로 Wardley position이 judgment/model estimate라면 불확실성을 숨기지 않는다.
- viewport 조정이나 label overlap 방지를 위해 component coordinate를 이동하지 않는다. Label offset이나 canvas composition을 먼저 조정한다.
- vertical order를 조직 seniority, runtime layer, priority 또는 cost로 해석하지 않는다.
- horizontal position을 delivery progress, calendar time 또는 product maturity percentage로 해석하지 않는다.

## Value-Chain Dependencies

Wardley Map value chain은 user/need와 capability를 **dependency relationship**으로 연결한다.

- 위 component가 아래 component에 의존해 user need를 실현한다는 model이 있을 때 link를 둔다.
- architecture상 `A calls B`, `A deploys on B`, `A sends event to B`만으로 Wardley dependency를 자동 생성하지 않는다.
- layout 미관을 위해 edge direction을 바꾸지 않는다. Dependency meaning이 불명확하면 source model을 먼저 정리한다.
- 같은 component name을 다른 identity에 재사용하지 않는다. Mermaid internal builder가 name/id로 node를 resolve·merge하므로 stable unique identity를 유지한다.
- 여러 map에서 capability 비교 시 이름만 같고 scope가 다른 entity를 같은 identity로 취급하지 않는다.

## Position Is A Strategic Model, Not A Fact Table

Wardley Map은 landscape model이다.

- visibility와 evolution 근거가 해석에 중요하면 interview, workshop judgment, market evidence 또는 explicit scenario 중 무엇인지 companion prose에 밝힌다.
- 다른 시점이나 scenario의 좌표를 한 map에 현재 사실처럼 섞지 않는다.
- disagreement가 중요한 경우 평균 좌표 하나로 숨기기보다 competing map/scenario 또는 annotation으로 드러낸다.
- exact quantitative comparison이 필요하면 좌표를 metric처럼 쓰지 말고 source table/chart를 함께 둔다.

## Evolution And Strategic Decorators

`evolve`, sourcing decorator와 `inertia`는 현재 topology보다 강한 strategic claim이다.

```mermaid
wardley-beta
    title Reliability Platform Strategy

    anchor Operator [0.94, 0.90]
    component Incident Console [0.82, 0.68] (build)
    component Detection Engine [0.68, 0.52] (build)
    component Metadata Catalog [0.55, 0.74] (buy)
    component Compute Platform [0.25, 0.94] (market)
    component Legacy Scheduler [0.48, 0.38] (inertia)

    Operator -> Incident Console
    Incident Console -> Detection Engine
    Detection Engine -> Metadata Catalog
    Detection Engine -> Compute Platform
    Detection Engine -> Legacy Scheduler

    evolve Detection Engine 0.70
    evolve Legacy Scheduler 0.62
    note "Replace bespoke scheduling dependency" [0.42, 0.48]
```

- `evolve Component N`은 component의 **target evolution position**을 나타내는 trend다. 완료일, delivery milestone 또는 확정 roadmap promise를 뜻하지 않는다.
- `evolve`가 future hypothesis인지 approved strategic intent인지 source에 맞게 설명한다.
- `(build)`, `(buy)`, `(outsource)`, `(market)`은 source-backed sourcing strategy에만 사용한다. 현재 procurement status와 future recommendation을 같은 표식으로 섞지 않는다.
- `(inertia)`는 change resistance에 대한 strategic observation이다. 오래된 system이라는 이유만으로 부여하지 않는다.
- note와 annotation은 reasoning을 보조하며 component position이나 relationship을 대신하지 않는다.

## Pipelines And Evolution Stages

Pipeline은 value-chain visibility가 같고 evolution position이 다른 related component 표현에 유용하다.

- arbitrary peer group을 한 줄로 정렬하는 layout trick으로 사용하지 않는다.
- pipeline child의 shared visibility가 strategic model에 맞는지 확인한다.
- custom evolution stage label/boundary는 map 해석 기준을 바꾼다. 미관이나 viewport 때문에 canonical/current source axis를 바꾸지 않는다.
- activity/practice/data/knowledge별 evolution vocabulary를 한 label set으로 통합하면 meaning이 손실되는지 확인한다.

## Scenario Discipline

Current landscape와 proposed move를 구분한다.

- 현재 위치, predicted movement와 sourcing decision을 하나의 확정 사실처럼 섞지 않는다.
- as-is와 to-be가 모두 중요하면 별도 map 또는 명확한 scenario annotation을 사용한다.
- `evolve` arrow만으로 evolution이 반드시 일어나거나 일정 내 완료된다고 주장하지 않는다.
- accelerator/deaccelerator 등 advanced marker는 source strategic hypothesis가 있을 때만 사용한다.

## Viewport And Labels

Wardley Map은 2차원 position 자체가 핵심 정보이므로 portrait preference보다 coordinate fidelity를 우선한다.

- canvas를 좁히려고 coordinate를 재배치하지 않는다.
- label collision은 label offset, shorter display label, note 분리 또는 larger readable canvas로 해결한다.
- custom `size`는 target artifact가 명시적 canvas를 요구하거나 readability가 개선될 때만 사용한다.
- component가 많아 dependency와 position을 함께 읽기 어려우면 user need/scenario별 map split을 검토한다.

## Renderer-Sensitive Review

Wardley Map은 syntax validity와 **landscape-model fidelity**를 따로 검증한다.

1. Map이 실제 user/need anchor와 capability value chain을 설명하는가.
2. 모든 component identity가 stable·unique하고 link가 의도한 component를 resolve하는가.
3. 모든 link가 runtime connectivity가 아닌 source-backed value-chain dependency인가.
4. 모든 coordinate를 `[visibility, evolution]` 순서로 해석했는가.
5. Visibility와 evolution position의 evidence/assumption이 충분히 드러나는가.
6. `evolve`를 date, schedule 또는 guaranteed outcome으로 오해하지 않았는가.
7. Sourcing decorator와 inertia가 실제 strategic observation/decision에 근거하는가.
8. Pipeline의 shared visibility와 custom evolution stage가 model semantics를 보존하는가.
9. Layout/viewport에 맞추려고 coordinate를 움직이지 않았는가.
10. Current landscape와 future scenario가 구분되는가.
11. 너무 복잡하면 dependency 삭제나 좌표 왜곡 대신 map scope를 좁혔는가.

문제가 있으면 좌표 미세 조정으로 그럴듯한 map을 만들지 않는다. User/need, dependency와 evolution reasoning을 먼저 고친다.

## Portable Fallback

Target renderer가 Wardley를 지원하지 않으면 **anchor/user need, capability identity, value-chain dependency, visibility/evolution position, sourcing/inertia와 scenario status**를 보존하는 table을 사용한다. Positioning이 핵심이면 static map artifact 또는 Wardley-native tool을 검토하고, runtime topology가 핵심이면 Architecture/C4/Flowchart로 전환한다.
