# Wardley Map

> `wardley-beta` 현재 syntax와 target renderer 지원은 Mermaid 공식 문서에서 확인한다. Wardley Mapping 의미는 Mermaid 문법보다 Wardley Mapping domain model을 우선한다.

누구의 어떤 요구를 충족하는지, value chain의 capability가 서로 어떻게 의존하고 evolution 축 어디에 있는지 함께 분석할 때 Wardley Map을 쓴다. runtime architecture, 일반 의존 그래프, 로드맵, 임의 2D 차트로 쓰지 않는다.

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

예제는 원문에 근거한 전략 모델을 전제한다. Analyst가 anchor이고 하위 capability가 상위 capability를 실현한다. 간선을 runtime call, 네트워크 연결, 실행 순서로 읽지 않는다.

## Coordinate Semantics

일반 `(x, y)`와 달리 Wardley 좌표는 **`[visibility, evolution]`** 순서다.

- 첫 값 `visibility`(`0.0–1.0`) — 위로 갈수록 사용자·value chain에서 더 잘 보인다.
- 둘째 값 `evolution`(`0.0–1.0`) — 오른쪽으로 갈수록 진화·산업화 수준이 높다.
- `0.62`, `0.55` 등은 정밀 측정값처럼 보인다. 판단이나 추정에 따른 위치라면 불확실성을 밝힌다.
- 화면 크기나 label 겹침 때문에 좌표를 옮기지 않는다. label offset이나 canvas 구성부터 조정한다.
- 세로 순서로 직급·runtime layer·우선순위·비용을 판단하지 않는다.
- 가로 위치로 진행률·날짜·제품 성숙도 백분율을 판단하지 않는다.

## Value-Chain Dependencies

Value chain은 사용자·요구와 capability를 의존 관계로 잇는다.

- 상위 component가 하위 component에 의존해 요구를 충족하는 모델일 때 연결한다.
- `A calls B`, `A deploys on B`, `A sends event to B`만으로 Wardley 의존성을 만들지 않는다.
- 미관상 방향을 바꾸지 않는다. 의존성이 불분명하면 원본 모델부터 정리한다.
- Mermaid builder는 name/id로 노드를 찾고 병합한다. component마다 고유한 이름과 안정적인 id를 유지한다.
- map 간 비교에서 이름이 같아도 범위가 다르면 별개로 본다.

## Position Is A Strategic Model, Not A Fact Table

Wardley Map은 landscape model이다.

- 해석에 중요하면 visibility와 evolution의 근거(인터뷰, 워크숍 판단, 시장 자료, 명시적 시나리오)를 본문에 밝힌다.
- 다른 시점·시나리오의 좌표를 현재 사실처럼 섞지 않는다.
- 중요한 이견은 평균 좌표로 감추지 않고 대안 map·시나리오·주석으로 드러낸다.
- 정밀 비교에는 좌표를 지표로 쓰지 않고 원자료 표나 차트를 병기한다.

## Evolution And Strategic Decorators

`evolve`, sourcing decorator, `inertia`는 현재 topology보다 강한 전략적 주장이다.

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

- `evolve Component N`은 목표 evolution 위치로의 추세다. 완료일·milestone·확정 로드맵을 뜻하지 않는다.
- `evolve`가 가설인지 승인된 전략 의도인지 원문에 맞게 밝힌다.
- `(build)`, `(buy)`, `(outsource)`, `(market)`은 근거 있는 sourcing 전략에만 쓴다. 현재 조달 상태와 향후 권고에 같은 표식을 섞지 않는다.
- `(inertia)`는 변화 저항에 관한 전략적 관찰이다. 노후화만으로 부여하지 않는다.
- note와 주석은 판단을 보조한다. 위치나 관계를 대신하지 않는다.

## Pipelines And Evolution Stages

Pipeline은 visibility가 같고 evolution이 다른 관련 component를 표현할 때 유용하다.

- 임의의 동급 요소를 정렬하는 데 쓰지 않는다.
- 하위 요소의 공통 visibility가 전략 모델에 맞는지 확인한다.
- 사용자 정의 단계명·경계는 해석 기준을 바꾼다. 미관·화면 때문에 원래 축을 바꾸지 않는다.
- activity/practice/data/knowledge별 evolution 용어를 통일할 때 의미가 손실되는지 확인한다.

## Scenario Discipline

현황과 제안을 구분한다.

- 현재 위치·예측 이동·조달 결정을 모두 확정 사실처럼 섞지 않는다.
- as-is와 to-be가 모두 중요하면 map을 나누거나 시나리오를 명시한다.
- `evolve` 화살표만으로 진화나 기한 내 완료를 단정하지 않는다.
- accelerator/deaccelerator 등은 원문에 전략 가설이 있을 때만 쓴다.

## Viewport And Labels

2차원 위치가 핵심이므로 세로 배치보다 좌표 보존을 우선한다.

- 폭을 줄이려고 좌표를 옮기지 않는다.
- label이 겹치면 offset 조정, 표시명 단축, note 분리, canvas 확대를 활용한다.
- 결과물에 canvas 명시가 필요하거나 가독성이 나아질 때만 `size`를 지정한다.
- 요소가 많아 의존성과 위치를 함께 읽기 어려우면 사용자 요구·시나리오별 분할을 검토한다.

## Renderer-Sensitive Review

문법과 landscape model 보존을 따로 검증한다.

1. 실제 user/need anchor와 capability value chain
2. component 식별자의 안정성·유일성과 link 대상 일치
3. 각 link가 원문에 근거한 value-chain 의존성인지, 단순 runtime 연결인지 구분
4. 전 좌표의 `[visibility, evolution]` 순서
5. visibility·evolution 근거와 가정이 충분히 드러나는지 여부
6. `evolve`와 날짜·일정·보장 결과 구분
7. sourcing decorator·inertia의 전략적 관찰·결정 근거
8. 공통 visibility와 사용자 정의 단계의 모델 의미 보존
9. 배치·화면 조정 시 좌표 보존
10. 현황과 미래 시나리오 구분
11. 과밀 시 의존성·좌표를 보존하며 범위 축소

문제가 있으면 좌표를 꾸미지 말고 user/need, 의존성, evolution 근거부터 고친다.

## Portable Fallback

대상이 Wardley를 지원하지 않으면 **anchor/user need, capability identity, value-chain dependency, visibility/evolution 위치, sourcing/inertia, 시나리오 상태**를 표로 보존한다. 위치가 핵심이면 정적 map이나 Wardley 전용 도구를 검토한다. runtime topology가 핵심이면 Architecture/C4/Flowchart로 바꾼다.
