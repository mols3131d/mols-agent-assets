# Ishikawa Diagram

> `ishikawa-beta`는 새롭고 version-sensitive한 Mermaid syntax다. 현재 문법과 renderer 지원은 Mermaid 공식 문서와 target renderer에서 확인한다.

하나의 **effect/problem**에 대한 가능한 cause를 category와 sub-cause로 구조화해 investigation space를 파악하려면 Ishikawa diagram을 사용한다. 입증된 causal model, 시간 순서, dependency graph 표현에는 사용하지 않는다.

## Basic: Cause Categories

```mermaid
ishikawa-beta
    Late data publication
    Process
        Manual approval delay
        Missing retry policy
    Data
        Source arrived late
        Schema changed
    Platform
        Worker unavailable
        Queue saturated
```

첫 node는 effect/problem, 이후 node는 cause hierarchy다. `Process`, `Data`, `Platform`은 source나 investigation framing에서 실제 사용하는 category로 가정한다. Fishbone 외관을 위해 흔한 category set을 자동으로 채우지 않는다.

## Indentation Owns Cause Hierarchy

Mermaid Ishikawa는 indentation으로 parent/child cause를 만든다. 첫 cause의 indentation이 이후 relative depth 기준이므로 indentation edit를 단순 formatting으로 취급하지 않는다.

```mermaid
ishikawa-beta
    Incorrect dashboard metric
    Source
        Duplicate records
        Missing records
    Transformation
        Join logic
            Wrong grain
            Non-unique key
        Aggregation
            Incorrect date boundary
            Nulls treated as zero
    Validation
        No reconciliation
        Threshold too broad
    Communication
        Metric definition changed
        Dashboard not refreshed
```

- sibling cause는 같은 decomposition level을 사용한다.
- child cause는 parent를 구체적으로 분해한다는 근거가 있을 때만 한 단계 아래에 둔다.
- indentation depth를 원인 중요도, 발생 확률, 증거 강도, 시간 순서로 해석하지 않는다.
- parser는 raw whitespace depth로 구조를 읽으므로 같은 hierarchy에 일관된 spaces를 사용하고 tabs/spaces 혼용이나 formatter 자동 reindent를 피한다.
- root/effect line이 더 들여쓰기 돼도 first cause 기준으로 relative hierarchy가 계산될 수 있으므로 화면상 column만으로 parent relation을 추론하지 않는다.
- 여러 category에 같은 문구가 반복돼도 Mermaid는 하나의 shared cause node로 연결하지 않는다. 공통 cause가 여러 effect/category와 실제 관계를 가지면 Flowchart나 table처럼 관계를 직접 표현하는 방식을 검토한다.

## Hypothesis Versus Evidence

Ishikawa는 **cause-oriented sensemaking surface**이지 causal proof가 아니다.

- 관찰된 fact, 확인된 contributing factor와 미검증 hypothesis를 같은 확정 어조로 섞지 않는다.
- hypothesis가 핵심이면 label이나 companion prose에서 `hypothesis`, `suspected`, `observed` 등으로 evidence status를 구분한다.
- correlation, temporal proximity, team intuition만으로 nested branch를 확정 causal chain처럼 만들지 않는다.
- root cause 미확정 시 diagram 제목이나 설명에 `root cause` 대신 `possible causes`, `investigation` 등 정확한 표현을 사용한다.
- 원인과 mitigation/action item을 같은 branch에 섞지 않는다. 해결책은 별도 action list, Flowchart 또는 follow-up artifact로 분리한다.

## One Effect Per Diagram

Fishbone head는 하나의 effect/problem을 나타낸다.

- 다른 symptom이나 outcome을 한 root label로 합쳐 공통 cause가 있는 것처럼 보이게 하지 않는다.
- 여러 effect를 독립적으로 조사해야 하면 diagram을 나눈다.
- 하나의 upstream factor가 여러 effect에 미치는 영향 관계가 핵심이면 multi-edge 관계를 직접 표현하는 Flowchart/table을 사용한다.

## Category Discipline

Category는 cause 탐색용 **decomposition lens**다.

- 한 diagram의 top-level category는 가급적 같은 분류 기준을 사용한다.
- `People`, `Process`, `Technology` 같은 generic template을 source evidence 없이 의무적으로 채우지 않는다.
- category 이름이 조직 ownership처럼 보여도 cause ownership을 자동으로 뜻하지 않는다.
- 빈 category를 “원인이 없다”는 증거로 해석하지 않는다. 조사 scope가 불완전할 수 있다.

## Layout Versus Semantics

Fishbone spine, 위·아래 branch 배치와 길이는 renderer가 정하는 presentation이다.

- head에 가깝거나 긴 branch를 더 강한 cause로 해석하지 않는다.
- 위쪽/아래쪽 배치를 positive/negative, internal/external 또는 priority axis로 사용하지 않는다.
- declaration order를 chronology나 ranked importance로 승격하지 않는다.
- nested hierarchy와 text identity를 보존하고 renderer가 물리적 위치를 바꿔도 의미를 유지한다.

## Viewport And Density

Ishikawa는 category 수와 depth가 늘수록 horizontal density가 급증한다.

- label을 과도하게 축약하거나 diagram 전체를 읽기 어렵게 downscale하지 않는다.
- 한 category가 너무 깊으면 해당 branch를 별도 investigation tree/table로 분리한다.
- 전체 cause inventory 중 excerpt만 보여주면 complete root-cause analysis처럼 표현하지 않는다.
- portrait viewport 선호보다 cause hierarchy fidelity를 우선하고 필요하면 여러 diagram으로 나눈다.

## Renderer-Sensitive Review

Ishikawa Diagram은 syntax validity와 **cause-model fidelity**를 따로 검증한다.

1. 첫 node가 조사 대상인 단일 effect/problem인가.
2. 모든 top-level category가 같은 decomposition lens를 사용하고 source/investigation framing에 근거하는가.
3. Indentation이 의도한 parent/child cause hierarchy와 정확히 일치하는가.
4. Spaces/tabs 혼용이나 formatting으로 raw indentation depth가 바뀌어 cause parent가 변경되지 않았는가.
5. Observation, confirmed factor와 hypothesis를 causal proof처럼 섞지 않았는가.
6. Nested depth, branch order와 rendered position을 importance·probability·chronology로 과해석하지 않았는가.
7. Solution/mitigation을 cause branch에 섞지 않았는가.
8. Tree hierarchy에서 중요한 shared cause identity나 multi-effect relationship이 손실되지 않는가.
9. 너무 넓거나 깊으면 hierarchy 왜곡 대신 branch split이나 table fallback을 검토했는가.

문제가 있어도 fishbone을 채우려고 cause나 category를 발명하지 않는다. Investigation evidence와 decomposition을 먼저 고치거나 관계를 더 직접적으로 표현하는 방식으로 전환한다.

## Portable Fallback

Target renderer가 Ishikawa를 지원하지 않으면 **effect, category, cause/sub-cause hierarchy와 evidence status**를 보존하는 nested list나 cause table로 전환한다. Proven dependency나 causal chain이 핵심이면 Flowchart 등 관계를 직접 표현하는 type을 사용한다.
