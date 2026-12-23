# Block Diagram

> Block syntax 지원 여부와 최신 세부 문법은 target renderer와 Mermaid 공식 문서에서 확인한다.

Block diagram은 relationship과 **author-controlled grid arrangement**가 readability에 중요한 system overview에 사용한다. Author control은 row·column occupancy와 relative placement를 뜻한다. Exact pixel coordinate, port, fixed geometry contract는 제외한다. Grid 위치는 기본적으로 presentation constraint다. Source가 layer·zone·physical placement처럼 위치에 의미를 부여하지 않으면 domain fact로 해석하지 않는다.

## Basic: Grid Layout

`columns`, declaration order와 `space`로 block의 상대 배치를 직접 구성할 수 있다.

```mermaid
block
    columns 3
    source["Source"] transform["Transform"] quality["Quality"]
    space warehouse[("Warehouse")] space

    source --> transform --> quality
    quality --> warehouse
```

`columns`와 `space`는 layout을 제어한다. 빈 slot이나 같은 row만으로 dependency, chronology, ownership, boundary를 주장하지 않는다. 실제 relationship은 edge로 명시한다.

`columns` 생략 또는 `auto` 사용 시 portrait viewport에 맞게 wrap된다고 가정하지 않는다. peer가 많아 한 줄이 너무 넓어질 수 있으면 적은 고정 column 수, grouping 또는 diagram split을 검토한다.

## Composite Blocks And Spans

Composite block은 child block을 함께 배치하는 **layout wrapper**로 사용할 수 있다. Source가 실제 containment, subsystem 또는 shared boundary를 뒷받침하면 grouping도 명시할 수 있다. Composite ID, reader-visible label과 semantic boundary는 구분한다.

Span은 block의 grid width만 조정한다. Component 중요도, capacity, scope 크기를 뜻하지 않는다.

```mermaid
block
    columns 3
    client["Client"] gateway["Gateway"] space

    block:platform:3
        columns 3
        ingest["Ingestion"] model["Modeling"] check["Quality"]
        cache[("Cache")] warehouse[("Warehouse")] audit[("Audit Log")]
    end

    client --> gateway
    gateway --> ingest
    ingest --> model --> check
    ingest --> cache
    model --> warehouse
    check --> audit
```

`block:platform:3`의 `platform`은 composite ID, `:3`은 parent grid 내 span이다. ID를 reader-visible subsystem title로 가정하지 않는다. Visible label이나 boundary 의미를 부여할 때 source 근거와 target renderer 표시 결과를 함께 확인한다.

### Reliable Layout Envelope

Nested grid와 span은 문법상 지원돼도 renderer layout에 민감하다. Portable documentation은 다음 범위부터 시작한다.

- span은 parent column 수를 넘기지 않는다.
- wide span이 현재 row의 남은 slot을 넘을 때 배치 동작에 의존하지 않는다. 필요하면 `space`, declaration order 또는 다음 row 구조를 명시적으로 조정한다.
- 한 reading surface에서 nesting 깊이와 span 수를 동시에 늘리지 않는다. 의미 있는 grouping 한 단계로 부족하면 overview/detail split을 먼저 검토한다.
- long label, mixed shape, nested composite와 multi-column span 결합 시 source review만으로 layout을 보장하지 말고 실제 target renderer에서 확인한다.
- span 값을 의미 있는 fixed geometry contract로 취급하지 않는다. 같은 syntax도 renderer version과 host에 따라 sizing·wrapping이 달라질 수 있다.

문법상 가능해도 render가 불안정하면 grid 복잡도를 높이기보다 nesting·span·label 길이를 줄이거나 다른 type으로 전환한다.

## Connections And Direction

- edge가 relationship 존재와 방향을 명시한다.
- composite ID에 edge 연결이 가능해도 **relationship이 실제 aggregate/group을 대상으로 할 때만** 사용한다. 특정 child와의 관계는 해당 child에 직접 연결한다.
- block arrow는 directional shape를 가진 **block**이며 relationship edge가 아니다. 단순 연결 방향은 ordinary edge로 표시한다.

## Layout Versus Semantics

- `columns`, span, declaration order와 `space`는 presentation layer다.
- 같은 row·column, 가까운 거리, 넓은 span을 chronology, priority, throughput, ownership, deployment fact로 해석하지 않는다.
- source가 실제 layer·rack·zone처럼 공간적 위치에 의미를 부여하면 label·grouping·annotation으로도 드러내고 grid 위치에만 의존하지 않는다.
- `space`와 `space:n`은 빈 grid slot이다. 누락된 component, network gap, trust boundary, reserved capacity를 나타내지 않는다.
- shape 차이가 domain type을 뜻하면 source나 local notation convention으로 의미를 확인한다. Shape 인상만으로 database, decision, priority 같은 의미를 만들지 않는다.

## Choosing Block Versus Other Types

- **Block**: 상대 배치와 grouping 직접 제어가 readability의 핵심일 때 사용한다.
- **Flowchart**: process, decision, dependency path와 자동 relationship layout이 핵심일 때 사용한다.
- **Architecture**: 해당 notation으로 service/resource topology와 architecture boundary를 직접 표현해야 할 때 사용한다.
- **Table / axis-oriented representation**: row·column 좌표, 정량 위치 또는 축 자체가 load-bearing data일 때 사용한다. Block grid 위치만으로 의미를 암시하지 않는다.

Block grid 유지가 relationship이나 grouping을 왜곡하면 다른 type이나 overview/detail split을 우선한다. Exact physical geometry나 coordinate가 핵심이면 span·`space`로 근사하지 말고 해당 정보를 명시할 수 있는 다른 representation을 사용한다. Portrait viewport에서 horizontal spread가 과도하면 column 수, grouping 또는 diagram split을 먼저 검토한다.

## Renderer-Sensitive Review

Block diagram은 **syntax validity와 visual stability를 별도로 검증**한다. 실제 target renderer 사용이 가능하면 다음을 확인한다.

1. span이 의도한 row와 width를 유지하고 sibling을 밀거나 겹치지 않는가.
2. nested composite의 child와 border·visible label이 겹치거나 잘리지 않는가.
3. long label과 non-rectangular shape가 span 안에서 clipping되지 않는가.
4. edge target과 arrow marker가 source relationship의 endpoint·direction과 일치하는가.
5. portrait viewport에서 default/auto row가 너무 넓어지지 않는가.

문제 발생 시 style tweak보다 grid 단순화, label 축약, span·nesting 축소 또는 diagram split을 먼저 검토한다.

## Rules

- Grid arrangement는 presentation constraint이며 exact geometry contract가 아니다.
- Composite ID, visible label과 semantic boundary를 구분하고 source에 없는 containment를 만들지 않는다.
- Span과 `space`는 layout control이며 domain magnitude나 missing entity를 뜻하지 않는다.
- span overflow나 deep nested grid의 renderer-specific 동작에 의존하지 않는다.
- adjacency나 block arrow로 source에 없는 relationship을 암시하지 않는다.
- aggregate relation이 아니면 composite ID 대신 실제 child endpoint에 연결한다.

## Portable Fallback

Target renderer가 Block diagram을 지원하지 않거나 필요한 nested/span layout이 불안정하면 relationship과 실제 grouping을 보존하는 flowchart 또는 text/table로 전환한다. Fallback에서 grid 좌표, `space`, span과 layout-only composite를 억지로 재현하지 않는다.
