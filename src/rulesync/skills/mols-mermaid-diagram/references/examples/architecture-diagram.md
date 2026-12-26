# Architecture Diagram

서비스·리소스 관계와 아키텍처 그룹이 핵심이고 렌더러가 지원하면 `architecture-beta`를 쓴다. `L`, `R`, `T`, `B`는 포트가 아닌 **간선 부착 면**이다. 화살표가 관계 방향을 나타낸다.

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

`group`은 원문의 subsystem, trust·network zone, runtime, 배포 경계 등에 쓴다. 근접 배치용으로 만들지 않는다. 논리 그룹을 배포 경계로 보지 않는다.

중첩 그룹으로 계층을 표현할 수 있다. 경계 통과를 강조하려면 서비스에 `{group}`을 붙인다.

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

`{group}`을 써도 그룹은 간선의 끝점이 아니다. 경계를 넘는 간선은 그룹 ID 대신 내부 서비스에 연결한다. 경계가 부차적이면 서비스 간 일반 간선이 간단하다.

## Sibling Alignment

`align row`와 `align column` 사용 전 최신 Mermaid 공식 문서와 대상 렌더러에서 버전별 지원을 확인한다.

같은 downstream 서비스로 향하는 동급 노드가 자동 배치로 겹치거나 너무 퍼지면 topology 변경 전 `align`을 검토한다. 가로 부착 면 조합이 같으면 `align column`으로 세로 정렬할 수 있어 세로 화면에 유리하다.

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

`align` 선언 순서는 시간·우선순위·소유권과 무관하다. 간선 방향과 충돌하면 배치에 실패할 수 있어 대상 렌더러에서 확인한다.

## Layout Tuning

배치 설정과 의미도 렌더러·버전별로 다르다. 최신 Mermaid 공식 문서와 대상 렌더러에서 확인한다.

topology와 그룹이 맞고 `align`으로 간격·밀도 조정이 안 될 때만 설정을 최소한으로 바꾼다.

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

설정은 topology를 유지하고 간격과 force-directed layout만 바꾼다. 논리적 위치가 같아 노드가 겹치면 지원 환경에서 설정값 확대보다 `align`을 우선한다. 그래도 읽기 어려우면 그룹 조정이나 분리를 검토한다.

## Rules

- `group`은 원문에 근거한 subsystem, zone, runtime, 배포 단위에만 쓴다.
- 서비스 ID는 고정 식별자, 대괄호 안은 표시 이름이다.
- 화살표는 관계 방향, `L`, `R`, `T`, `B`는 간선 부착 면만 뜻한다. 부착 면은 data flow·의존 방향·network port와 무관하다.
- `align`과 배치 설정에서 원문에 없는 순서·우선순위·소유권·배치 의미를 추론하지 않는다.
- `{group}`은 경계 통과를 명확히 보여줘야 할 때만 쓴다.
- `junction`은 연결과 fan-out을 정리하는 특수 노드다. 실제 서비스나 인프라로 보지 않는다.
- 외부 icon pack은 렌더러 설정과 trust boundary 확인 후에만 쓴다.
- 관계 추적이 어렵거나 세로 화면에서 너무 넓으면 추가 설정보다 개요·상세 분리를 검토한다.

## Portable Fallback

렌더러가 `architecture-beta`나 필요한 버전별 기능을 지원하지 않으면 호환성이 높은 flowchart로 전환한다. 관계와 그룹은 유지하되 부착 면, `align`, junction까지 억지로 재현하지 않는다.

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

원문에 없는 경계·의존성은 추가하지 않는다. 연결용 junction은 분기를 유지하며 직접 연결로 줄일 수 있다.
