# Architecture Diagram

service·resource 관계와 의미 있는 architecture grouping이 핵심이고 target renderer가 `architecture-beta` 지원하면 사용한다. `L`, `R`, `T`, `B`는 domain port가 아닌 **edge 부착 면을 정하는 layout hint**다. arrow가 실제 관계 방향을 표현한다.

```mermaid
architecture-beta
    group platform(cloud)[Data Platform]

    service gateway(internet)[API Gateway] in platform
    service worker(server)[Pipeline Worker] in platform
    service warehouse(database)[Warehouse] in platform
    service cache(disk)[Cache] in platform

    gateway:R --> L:worker
    worker:R --> L:warehouse
    worker:B --> T:cache
```

## Architecture Grouping And Boundary

`group`은 subsystem, trust·network zone, runtime, deployment boundary 등 **source가 실제로 구분하는 architecture grouping**에 사용한다. 근접 배치만 위해 group을 만들거나 logical grouping을 deployment boundary로 승격하지 않는다.

Nested group으로 hierarchy를 표현할 수 있다. group 간 boundary crossing을 명확히 보여줘야 하면 service에 `{group}` modifier를 사용한다.

```mermaid
architecture-beta
    group platform(cloud)[Data Platform]
    group public(cloud)[Public Edge] in platform
    group private(cloud)[Private Services] in platform

    service gateway(internet)[API Gateway] in public
    service api(server)[Pipeline API] in private
    service worker(server)[Worker] in private
    service warehouse(database)[Warehouse] in private
    junction dispatch in private

    gateway{group}:R --> L:api{group}
    api:R --> L:dispatch
    dispatch:R --> L:worker
    worker:B --> T:warehouse
```

`{group}`은 group 자체를 edge endpoint로 만들지 않는다. Group ID를 edge에 직접 연결하지 말고 group 내 service 기준으로 boundary 통과 edge를 표현한다. Boundary crossing이 핵심 아니면 일반 service-to-service edge가 더 단순하다.

## Sibling Alignment

`align row` / `align column`은 renderer/version에 따라 지원이 달라지는 Architecture feature다. 사용 전 최신 Mermaid 공식 문서와 target renderer 지원을 확인한다.

같은 downstream service를 향하는 sibling이 layout heuristic 탓에 겹치거나 과도하게 퍼지면 topology 변경 전 `align`을 검토한다. 같은 horizontal attachment pair로 연결된 sibling은 `align column`으로 세로 stack을 만들 수 있어 portrait viewport에도 유리하다.

```mermaid
architecture-beta
    group platform(cloud)[Data Platform]

    service source_a(disk)[Source A] in platform
    service source_b(disk)[Source B] in platform
    service source_c(disk)[Source C] in platform
    service worker(server)[Pipeline Worker] in platform

    source_a:R --> L:worker
    source_b:R --> L:worker
    source_c:R --> L:worker

    align column source_a source_b source_c
```

`align`은 presentation constraint다. 선언 순서를 chronology, priority, ownership으로 해석하지 않는다. Align 순서와 기존 edge 방향이 충돌하면 layout이 실패할 수 있으므로 target renderer에서 확인한다.

## Layout Tuning

Architecture layout tuning도 renderer/version에 따라 달라진다. 지원 config와 semantics는 최신 Mermaid 공식 문서와 target renderer에서 확인한다.

Topology와 grouping이 맞고 `align`으로 spacing·density 문제를 해결할 수 없을 때만 renderer config를 최소한으로 조정한다.

```mermaid
---
config:
  architecture:
    nodeSeparation: 90
    idealEdgeLengthMultiplier: 2
    seed: 7
---
architecture-beta
    service source(disk)[Source]
    service parser(server)[Parser]
    service validator(server)[Validator]
    service store(database)[Store]

    source:R --> L:parser
    parser:R --> L:validator
    validator:R --> L:store
```

Layout config는 spacing과 force-directed layout만 조정하며 topology는 바꾸지 않는다. 같은 logical position 탓에 sibling이 겹치면 config 값 확대보다 지원 renderer에서 `align`을 우선한다. 여전히 읽기 어려우면 grouping이나 diagram split을 검토한다.

## Rules

- `group`은 source가 뒷받침하는 subsystem, zone, runtime, deployment grouping에만 사용한다.
- service ID는 stable identifier로, bracket label은 사람이 읽는 이름으로 사용한다.
- arrow가 관계 방향을 표현한다. `L`, `R`, `T`, `B`는 edge 부착 면만 지정하며 data flow, dependency 방향, 실제 network port를 뜻하지 않는다.
- `align`과 layout config는 presentation layer다. 이 값으로 source에 없는 order, priority, ownership, placement semantics를 만들지 않는다.
- `{group}` modifier는 boundary crossing을 시각적으로 명확히 해야 할 때만 사용한다.
- `junction`은 connection·fan-out 구조 정리용 특수 node다. 실제 service나 infrastructure component로 해석하지 않는다.
- external icon pack은 renderer configuration과 trust boundary 확인 후에만 사용한다.
- 복잡한 topology로 관계 추적이 어렵거나 portrait viewport에서 가로로 과도하게 퍼지면 config 추가 조정보다 overview/detail 분리를 검토한다.

## Portable Fallback

target renderer가 `architecture-beta`나 필요한 version-sensitive feature를 지원하지 않으면 **관계와 의미 있는 grouping을 보존하는 더 널리 지원되는 flowchart**로 전환한다. Attachment side, `align`, junction 등 presentation detail을 억지로 재현하지 않는다.

```mermaid
flowchart TB
    subgraph platform[Data Platform]
        direction TB

        subgraph public[Public Edge]
            gateway[API Gateway]
        end

        subgraph private[Private Services]
            direction TB
            api[Pipeline API] --> worker[Worker]
            worker --> warehouse[(Warehouse)]
        end

        gateway --> api
    end
```

Fallback에서도 source에 없는 boundary나 dependency를 만들지 않는다. Architecture의 junction이 연결 보조용이면 동등한 direct edge로 축약할 수 있지만 branching connectivity는 그대로 보존한다.
