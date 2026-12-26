# Block Diagram

> Block syntax 지원 여부와 최신 세부 문법은 target renderer와 Mermaid 공식 문서에서 확인한다.

시스템 개요에서 관계와 **그리드 직접 배치**가 가독성의 핵심이면 Block을 쓴다. 행·열 점유와 상대 위치만 정한다. 픽셀 좌표·포트·고정 형상은 제외한다. 계층·구역·물리적 위치 등 원문에 근거가 있을 때만 배치에 의미를 둔다.

## Basic: Grid Layout

`columns`, 선언 순서, `space`로 상대 위치를 정한다.

```mermaid
block
    columns 3
    source["Source"] transform["Transform"] quality["Quality"]
    space warehouse[("Warehouse")] space

    source --> transform --> quality
    quality --> warehouse
```

`columns`와 `space`는 배치용이다. 빈칸·같은 행은 의존성·시간순·소유권·경계의 근거가 아니다. 관계는 간선으로 명시한다.

`columns` 생략이나 `auto`가 세로 화면에 맞는 줄바꿈을 보장하지 않는다. 한 행이 너무 넓어질 수 있으면 적은 고정 열 수, 그룹화, 분리를 검토한다.

## Composite Blocks And Spans

복합 블록은 하위 블록을 함께 배치한다. 원문에 포함 관계·subsystem·공유 경계가 있으면 그룹도 명시할 수 있다. ID·표시 레이블·의미상 경계는 구분한다.

span은 블록 너비만 정한다. 중요도·용량·범위와 무관하다.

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

`block:platform:3`의 `platform`은 복합 블록 ID, `:3`은 상위 그리드의 span이다. ID를 표시 제목으로 보지 않는다. 레이블·경계의 의미는 원문과 렌더러에서 확인한다.

### Reliable Layout Envelope

중첩·span 배치는 렌더러에 민감하다. 호환성 지침은 다음과 같다.

- span은 상위 열 수를 넘기지 않는다.
- 남은 칸보다 긴 span은 자동 배치에 맡기지 않는다. 필요하면 `space`·선언 순서·다음 행을 조정한다.
- 중첩 깊이와 span 수를 한 화면에서 함께 늘리지 않는다. 한 단계로 부족하면 개요·상세 분리부터 검토한다.
- 긴 레이블·혼합 도형·중첩 블록·다중 열 span을 함께 쓰면 코드 외에 대상 렌더러에서도 확인한다.
- 크기·줄바꿈은 버전·호스트에 따라 달라진다. span은 고정 형상이 아니다.

렌더링이 불안정하면 중첩·span·레이블 길이를 줄이거나 유형을 바꾼다.

## Connections And Direction

- 관계와 방향은 간선으로 명시한다.
- **그룹 전체와의 관계만** 복합 블록 ID에 연결한다. 하위 블록과는 직접 연결한다.
- block arrow는 간선이 아닌 **화살표 모양 블록**이다. 단순 연결에는 일반 간선을 쓴다.

## Layout Versus Semantics

- `columns`, span, 선언 순서, `space`는 배치용이다.
- 같은 행·열, 근접성, 넓은 span은 시간순·우선순위·처리량·소유권·배포의 근거가 아니다.
- 원문에서 계층·랙·구역 등 위치가 중요하면 레이블·그룹·주석으로도 표시한다.
- `space`와 `space:n`은 빈칸이다. 요소 누락·network gap·trust boundary·예약 용량과 무관하다.
- 도형별 유형은 원문·표기 관례로 확인한다. 모양만 보고 DB·의사결정·우선순위를 추론하지 않는다.

## Choosing Block Versus Other Types

- **Block**: 상대 위치·그룹 직접 제어
- **Flowchart**: 절차·의사결정·의존 경로와 관계 자동 배치
- **Architecture**: 서비스·리소스 topology와 아키텍처 경계
- **Table / axis-oriented representation**: 행·열 좌표, 정량 위치, 축 자체가 핵심 데이터인 경우. 그리드만으로 의미를 암시하지 않는다.

그리드가 관계·그룹을 왜곡하면 유형 전환이나 개요·상세 분리를 우선한다. 정확한 형상·좌표가 핵심이면 span·`space` 근사 대신 직접 명시할 표기를 쓴다. 세로 화면에서 너무 넓으면 열 수·그룹 조정이나 분리부터 검토한다.

## Renderer-Sensitive Review

문법과 **시각적 안정성**은 따로 검증한다. 가능하면 대상 렌더러에서 확인한다.

1. span의 행·너비 유지와 동급 블록 밀림·겹침 여부
2. 중첩된 하위 블록·테두리·레이블의 겹침과 잘림
3. span 내 긴 레이블·비직사각형 도형의 잘림
4. 간선 끝점·화살표와 원문의 대상·방향 일치 여부
5. 세로 화면에서 기본·자동 행의 과도한 너비

문제가 있으면 스타일보다 그리드 단순화·레이블 축약·span과 중첩 축소·분리를 먼저 검토한다.

## Rules

- 그리드는 고정 형상 대신 상대 배치만 제어한다.
- 복합 블록 ID·레이블·경계를 구분한다. 원문에 없는 포함 관계를 만들지 않는다.
- span과 `space`는 배치용이다. 도메인 값의 크기·개체 누락과 무관하다.
- span overflow·깊은 중첩의 렌더러별 동작에 의존하지 않는다.
- 근접성·block arrow로 원문에 없는 관계를 암시하지 않는다.
- 집합체가 대상이 아니면 하위 블록에 직접 연결한다.

## Portable Fallback

Block 미지원이나 중첩·span 배치 불안정 시 관계와 실제 그룹을 flowchart나 글·표로 옮긴다. 좌표·`space`·span·배치용 복합 블록까지 억지로 재현하지 않는다.
