# Cynefin Diagram

> `cynefin-beta` 현재 syntax와 renderer 지원은 Mermaid 공식 문서에서 확인한다. Cynefin framework 의미는 Mermaid 문법보다 Cynefin current domain model과 source context를 우선한다.

**system/context**를 sense-making하고 적합한 decision approach 선택이 핵심이면 Cynefin diagram을 사용한다. Task 종류를 영구 분류하는 taxonomy나 일반 priority matrix로 사용하지 않는다.

## Basic: Contextual Sense-Making

```mermaid
cynefin-beta
    title Data Platform Decisions

    complex
        "Discover a new data product"
        "Investigate emergent user behavior"

    complicated
        "Tune distributed query performance"

    clear
        "Rotate an expired credential"
        "Run a documented backfill"

    chaotic
        "Stop active data corruption"

    confusion
        "Unclassified production anomaly"
```

예제 item은 **현재 context에서의 판단**이다. `Rotate an expired credential`이 항상 Clear는 아니다. runbook·authority·failure mode가 불명확하면 같은 label도 다른 domain일 수 있다.

## Domain Meaning Is Contextual

현재 Mermaid beta grammar는 `complex`, `complicated`, `clear`, `chaotic`, `confusion`을 fixed keyword로 제공한다. Domain assignment는 source-backed sense-making judgment다.

- **Clear**: cause/effect와 대응이 명확해 standard/best practice 적용 가능한 context.
- **Complicated**: cause/effect 파악 가능하나 expertise나 analysis 필요한 context.
- **Complex**: interaction에서 pattern이 emerge하며 hindsight에서 더 잘 보이는 context.
- **Chaotic**: 즉시 안정화 action이 필요하고 아직 유효한 cause/effect relation을 전제할 수 없는 context.
- Mermaid의 **`confusion`**: 현재 renderer의 central domain 입력용 syntax keyword다. Cynefin framework의 canonical terminology와 동일시하지 않는다.

## Framework Versus Renderer Boundary

현재 Cynefin sources와 Mermaid upstream correction 논의는 canonical central domain을 **Aporetic**으로 구분한다. 현재 Mermaid beta renderer의 `confusion` keyword/label은 이 구분을 온전히 표현하지 못하는 **notation boundary**다.

- target renderer syntax에 맞춰 `confusion`을 사용할 수 있지만, source의 `Aporetic`을 synonym처럼 몰래 대체하지 않는다.
- framework terminology가 핵심이면 companion prose/table에서 source term과 Mermaid rendering term을 명시적으로 구분한다.
- 현재 Mermaid quadrant geometry, boundary style과 central label을 Cynefin framework의 authoritative visual semantics로 취급하지 않는다.
- Mermaid beta syntax는 바뀔 수 있으므로 target version을 확인한다. 아직 미지원인 `aporetic` keyword를 기억이나 upstream proposal만으로 사용하지 않는다.
- framework fidelity가 diagram convenience보다 중요하고 현재 renderer가 의미 보존에 미흡하면 table 또는 source-aligned static artifact를 우선한다.

## Do Not Treat Domains As Intrinsic Task Types

- 같은 activity도 constraints, knowledge, urgency와 environment에 따라 domain이 달라질 수 있다.
- team이나 system 전체를 `complex`, `chaotic` 같은 label로 낙인찍지 않는다. 판단 대상 context를 구체적으로 적는다.
- 필요하면 domain assignment가 workshop hypothesis인지, observed operating condition인지, agreed decision framing인지 주변 설명에서 밝힌다.
- domain 이견을 단일 정답처럼 평균내지 않는다. uncertainty 또는 competing interpretation을 드러낸다.

## Domain Declaration Integrity

기본적으로 각 domain block은 diagram에서 한 번만 선언한다.

- 같은 domain을 여러 block으로 재선언하면 현재 Mermaid DB는 append 대신 기존 domain entry를 덮어쓸 수 있다.
- item이 많아도 `complex` block을 반복하지 않는다. 한 block으로 모으거나 scope를 나눈다.
- repeated declaration의 parser 통과를 data preservation 보장으로 해석하지 않는다.

## Transitions Represent Domain Movement

Mermaid transition은 서로 다른 domain 간 movement를 표현한다.

```mermaid
cynefin-beta
    title Incident Sensemaking And Learning Loop

    complex
        "Probe unknown failure mode"
        "Run safe recovery experiments"

    complicated
        "Analyze repeated pattern"
        "Review architecture constraint"

    clear
        "Apply codified runbook"
        "Execute verified rollback"

    chaotic
        "Contain active corruption"
        "Disable unsafe publisher"

    confusion
        "Conflicting telemetry"

    confusion --> chaotic : "Impact confirmed"
    confusion --> complex : "Safe probe defined"
    chaotic --> complex : "Impact stabilized"
    complex --> complicated : "Repeatable pattern identified"
    complicated --> clear : "Runbook and guardrail verified"
    clear --> complicated : "Exception breaks the rule"
    clear --> chaotic : "Control failure causes collapse"
```

- transition label은 domain movement를 뒷받침하는 evidence, condition 또는 learning을 설명한다.
- Mermaid transition은 **특정 item identity를 source와 destination에 bind하지 않는다.** `Conflicting telemetry`의 정확한 transition을 추적하려면 before/after diagram이나 companion table로 identity를 보존한다.
- transition을 workflow step, runtime dependency 또는 guaranteed lifecycle로 해석하지 않는다.
- source에 movement evidence 없으면 “성숙하면 Complex → Complicated → Clear” 같은 선형 경로를 자동 추가하지 않는다.
- `clear --> chaotic` 같은 catastrophic movement는 실제 scenario risk 설명에만 사용한다.
- 현재 Mermaid transition grammar가 framework의 dynamic/liminal movement를 완전히 모델링한다고 가정하지 않는다.

## Domain Placement Is Fixed Presentation

Renderer는 declaration order와 무관하게 domain 위치를 고정한다.

- declaration order를 priority, maturity 또는 transition order로 해석하지 않는다.
- Complex/Complicated/Clear/Chaotic 화면 위치를 custom organizational quadrant로 재정의하지 않는다.
- boundary waviness, color와 domain area size는 renderer presentation이며 item volume·risk magnitude·probability를 뜻하지 않는다.
- 현재 renderer의 boundary geometry를 canonical framework boundary semantics로 확대 해석하지 않는다.
- theme/config 변경 후에도 domain assignment와 transition meaning을 유지한다.

## Confusion And Density

Mermaid renderer의 central `confusion` area는 작아 표시 가능한 item 수가 제한된다.

- central domain에 item을 backlog처럼 쌓지 않는다. 미판단 context를 빠르게 드러내고 다음 sense-making으로 넘기는 데 사용한다.
- 현재 renderer는 central area 일부 item만 표시하고 나머지를 overflow badge로 요약할 수 있다. item identity가 중요하면 실제 target render를 확인한다.
- 네 main domain도 long list가 overflow될 수 있다. item count를 줄이려 서로 다른 context를 한 label로 합치지 않는다. scenario/team/time slice별 split을 검토한다.

## Empty Domains And Completeness

빈 domain만으로 해당 work/context가 조직에 없다고 결론내리지 않는다.

- diagram scope가 workshop sample인지 complete inventory인지 구분한다.
- 일부 domain만 선언해도 framework position은 고정되므로 absence를 evidence로 과해석하지 않는다.
- complete portfolio analysis가 필요하면 source table과 함께 coverage를 검증한다.

## Self-Loops And Repeated Context

현재 Mermaid implementation은 self-loop transition을 무의미한 relation으로 취급해 생략한다.

- domain 내 상태 유지를 self-loop arrow로 표현하지 않는다.
- 같은 domain 내 context 변화 과정이 핵심이면 item label/prose 또는 별도 process representation을 사용한다.
- item의 temporal history를 Cynefin transition만으로 추적하지 않는다.

## Viewport And Renderer Review

Cynefin은 fixed framework-style geometry를 사용한다.

- portrait viewport에 맞추려 domain geometry나 framework relation을 재배치하지 않는다.
- item label을 읽을 수 없게 축소하기보다 scope를 줄이거나 companion table을 사용한다.
- visual regression이 중요하면 boundary/config seed 등 renderer-sensitive presentation을 target에서 확인한다. seed나 waviness를 domain fact로 취급하지 않는다.

## Renderer-Sensitive Review

Cynefin Diagram은 syntax validity와 **sense-making fidelity**를 따로 검증한다.

1. 각 item이 task 영구 속성 대신 구체적인 current context를 나타내는가.
2. Domain assignment가 source-backed judgment이며 필요한 uncertainty를 드러내는가.
3. Source의 Aporetic/Confused terminology와 Mermaid `confusion` keyword 간 notation mismatch를 과도하게 단순화하지 않았는가.
4. 각 domain을 한 번만 선언하고 repeated block으로 이전 item을 잃지 않았는가.
5. Transition이 실제 domain movement/evidence를 나타내며 workflow나 runtime edge로 과해석되지 않는가.
6. Transition을 특정 item movement처럼 표시하면서 item identity 근거를 잃지 않았는가.
7. Source 없이 linear maturity path나 catastrophic transition을 추가하지 않았는가.
8. Declaration/render position, color와 boundary geometry를 priority·magnitude·probability 또는 canonical framework semantics로 과해석하지 않았는가.
9. Central-area overflow와 main-domain density가 item identity를 숨기지 않는가.
10. Empty domain이나 partial diagram을 complete organizational inventory로 해석하지 않았는가.
11. Exact history/process가 필요한데 Cynefin framework로 대신하지 않았는가.

문제 있으면 domain label을 억지로 확정하지 않는다. Context와 evidence를 더 좁히거나 uncertainty를 유지하며 다른 representation을 병행한다.

## Portable Fallback

Target renderer가 Cynefin을 지원하지 않거나 framework terminology 보존에 미흡하면 **context/item, source domain term, renderer term이 다르면 그 mapping, decision rationale, confidence/uncertainty와 domain movement evidence**를 보존하는 table을 사용한다. Exact workflow나 lifecycle이 핵심이면 Flowchart/State/Timeline 등 해당 relation을 직접 표현하는 type으로 전환한다.
