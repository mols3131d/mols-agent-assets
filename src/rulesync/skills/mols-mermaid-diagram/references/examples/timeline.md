# Timeline

> Timeline syntax와 version별 feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

Duration보다 **ordered periods, milestones와 era grouping**이 중요하면 `timeline`을 사용한다. Mermaid Timeline의 period는 date type 아닌 text다. Renderer는 날짜를 parse·sort하거나 시간 간격을 scale로 계산하지 않는다.

Period에 arbitrary text를 허용해도 process step 대체 문법으로 해석하지 않는다. `Plan → Build → Test`처럼 temporal bucket보다 절차·transition이 핵심이면 Flowchart가 더 직접적이다.

## Basic: Ordered Milestones

```mermaid
timeline
    title Release history
    2024 : Baseline published
    2025 : Validation added
    2026 : Recovery workflow introduced
```

Source order가 rendered chronology를 결정한다. 실제 날짜가 있으면 timeline 변환 전 source facts를 시간순으로 정렬·검증한다. Renderer의 순서 교정을 기대하지 않는다.

Visual spacing은 elapsed time에 비례하지 않는다. `2024 → 2025`와 `2025 → 2030`의 간격이 비슷해도 같은 duration을 뜻하지 않는다.

## Temporal Precision, Order And Same-Period Events

Period label의 precision을 source evidence보다 높이지 않는다. Source가 `2025`만 명시하면 정렬·미관 때문에 `2025-01` 또는 `2025-01-01`을 만들지 않는다. Approximate·uncertain timing이 중요하면 불확실성을 지워 exact date처럼 보이게 하지 않는다.

Chronological order의 precision도 source보다 높이지 않는다. 선후 미확인 사건에 declaration order만으로 total order를 부여하지 않는다. 실제 같은 temporal bucket에 속하고 선후가 중요하지 않으면 같은 period에 co-locate한다. 아니면 order uncertainty를 보존하는 table이나 prose를 사용한다.

실제 같은 temporal bucket에 속하는 여러 event는 한 period에 둘 수 있다.

```mermaid
timeline
    title Reliability program history
    2024-02 : Baseline measured
            : Two source failures observed
    2024-05 : Contract gaps confirmed
    2024-07 : Data contract adopted
    2025-04 : Validation rollout started
            : Tier-1 sources covered first
    2026-01 : Automated recovery enabled
```

같은 period의 여러 event는 **co-located facts**일 뿐이다. Renderer가 period/event association을 arrow-like connector로 그려도 source에 causality, dependency, approval 관계가 생기지 않는다.

- event 상하 순서만으로 causality, dependency, approval chain 또는 within-period chronology를 주장하지 않는다.
- compact하게 보이려 다른 날짜의 사실을 한 period로 합치지 않는다.
- month → quarter → year처럼 source granularity를 낮출 때 질문에 필요한 수준인지 확인하고 해석에 영향을 주는 aggregation을 드러낸다.
- within-period order가 중요하면 source evidence가 뒷받침하는 더 세밀한 period를 사용하거나 sequence/flowchart 같은 다른 type을 검토한다.
- 한 period에 annotation을 계속 쌓지 않는다. 실제 co-located fact 외 rationale, evidence detail, 설명은 companion prose/table로 옮긴다.

## Sections Are Contiguous Grouping

`section`은 독립 parallel lane이 아닌 **뒤따르는 period들을 다음 section 전까지 묶는 contiguous grouping**이다. Era, release generation, contiguous phase처럼 chronology상 연속 구간에 사용한다.

```mermaid
timeline
    title Reliability program evolution
    section Discovery
        2024-02 : Baseline measured
        2024-05 : Contract gaps confirmed
    section Decision
        2024-07 : Data contract adopted
        2025-01 : Reconciliation selected
    section Delivery
        2025-04 : Validation rollout
        2025-09 : Recovery API released
    section Operations
        2026-01 : First automated recovery
        2026-06 : Policy revised
```

Owner, team, workstream처럼 반복 등장하는 category를 section별로 모으려 실제 chronology를 재정렬하지 않는다. 같은 section label을 다시 열어 recurring lane처럼 사용하지 않는다. Category가 interleave되면 section을 줄이거나 separate timelines, table 또는 질문에 더 직접적인 representation을 사용한다.

## Decision History Without Invented Causality

Timeline은 decision history를 보여줄 수 있지만 **decision rationale나 evidence 관계를 edge로 표현하지 않는다.** Evidence와 decision이 서로 다른 시점에 존재하면 각각 실제 period에 둔다.

```mermaid
timeline
    title Project decision history
    section Evidence
        2025-01 : Source schema reviewed
        2025-03 : Reconciliation failures observed
    section Decision
        2025-04 : Quality gate approved
    section Delivery
        2026-02 : Recovery API released
```

Source가 `evidence → decision` 관계를 명시적으로 뒷받침하면 companion prose나 별도 relationship-oriented diagram으로 설명한다. 과거 evidence를 이후 milestone의 두 번째 event로 옮겨 동시 발생처럼 보이게 하지 않는다.

## Direction And Viewport

Mermaid v11.14+는 `LR`과 `TD` direction을 지원한다. Direction은 presentation만 바꾸며 source order와 chronology를 유지한다.

```mermaid
timeline TD
    title Release history
    2024 : Baseline published
    2025 : Validation added
    2026 : Recovery workflow introduced
```

Portrait viewport에서 LR이 너무 넓으면 `TD`를 **후보로 검토**한다. TD는 chronology를 세로 배치하지만 compact width나 안정적 rendering을 보장하지 않는다. Target renderer의 TD 지원을 확인하고 실제 rendered artifact에서 axis와 event connector marker, label wrapping, section width, 전체 viewport를 함께 검증한다. TD가 불안정하거나 더 복잡하면 LR, split 또는 fallback으로 돌아간다.

## Choosing Timeline Versus Other Types

- **Timeline**: ordered milestones, periods, eras와 contiguous grouping이 핵심이면 사용한다.
- **Gantt**: duration, overlap, start/end date, dependency 또는 proportional time axis가 핵심이면 사용한다.
- **Sequence / Flowchart**: message order, process transition, causality 또는 branching relationship이 핵심이면 사용한다.
- **Table**: exact timestamps, sortable records, recurring categories 또는 여러 field 비교가 핵심이면 사용한다.

Timeline의 visual spacing이나 section layout으로 duration 또는 parallel ownership을 암시하지 않는다.

## Renderer-Sensitive Review

Timeline의 syntax validity, temporal fidelity, visual stability를 따로 검증한다.

1. rendered period 순서가 source가 뒷받침하는 chronology와 일치하는가.
2. period label이나 declaration order가 source보다 temporal precision을 높이지 않았는가.
3. period granularity 축소로 distinct events를 같은 시점에 합치지 않았는가.
4. axis/event connector arrow가 causal·dependency edge처럼 읽히지 않는가.
5. section 때문에 interleaved chronology를 재정렬하거나 같은 section을 lane처럼 재사용하지 않았는가.
6. target renderer가 선택한 LR/TD를 지원하고 실제 viewport에서 읽을 수 있는가.
7. 한 period의 많은 event나 긴 label이 전체 spacing·height를 불필요하게 키우지 않는가.
8. long title이 diagram width나 downscaling을 지배하지 않는가.

문제가 있으면 styling으로 숨기기보다 title·label 축약, detail offload, supported temporal granularity, section 축소, direction 변경 또는 diagram split을 먼저 검토한다.

## Rules

- Period text를 date parser나 automatic sorter처럼 취급하지 않는다.
- Period label이 실제 chronology를 나타내지 않으면 Timeline으로 process diagram을 대체하지 않는다.
- Source가 뒷받침할 때만 declaration order를 chronology로 사용하고 temporal precision을 높이지 않는다.
- Visual distance를 elapsed duration으로 해석하지 않는다.
- Visual connector를 source의 causality·dependency 관계로 승격하지 않는다.
- Same-period events는 co-location만 뜻한다. 설명 detail을 무제한 쌓지 않는다.
- Section은 contiguous grouping에 사용한다. Recurring category의 parallel lane으로 사용하지 않는다.
- Evidence, decision, consequence의 실제 시점을 보존한다.
- TD는 viewport option이다. Semantics나 renderer stability를 보장하지 않는다.
- duration, overlap, dependency 또는 proportional time scale이 중요하면 Timeline 대신 더 직접적인 type을 사용한다.

## Portable Fallback

Target renderer가 Timeline이나 필요한 direction을 안정적으로 지원하지 않으면 source order, temporal precision, 의미 있는 section grouping을 보존하는 ordered list나 table로 전환한다. Duration·overlap이 중요하고 의미를 보존할 수 있으면 Gantt를 사용한다. Fallback에서 Timeline의 visual spacing이나 connector arrow를 실제 time scale 또는 causal relation처럼 재현하지 않는다.
