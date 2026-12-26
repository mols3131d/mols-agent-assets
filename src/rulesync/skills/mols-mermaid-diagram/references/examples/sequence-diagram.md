# Sequence Diagram

> `sequenceDiagram` 현재 syntax와 renderer behavior는 target renderer와 Mermaid 공식 문서에서 확인한다.

**메시지 방향과 상호작용 순서**가 핵심이면 `sequenceDiagram`을 쓴다. 의존성·책임 구조만으로 메시지 흐름을 만들지 않는다.

```mermaid
sequenceDiagram
    participant User
    participant API
    participant Store

    User->>API: Submit request
    API->>Store: Save request
    Store-->>API: Request ID
    API-->>User: Accepted
```

메시지를 위에서 아래로 선언한 순서가 시간 순서다. 배치용 재정렬도 순서를 바꾼다.

## Participant Identity And Order

참여자마다 고정 ID 하나를 쓴다. ID와 표시 레이블을 구분한다.

- 선언 순서에 따른 좌우 배치는 업무 우선순위·책임 서열과 무관하다.
- 원문이 행위자와 시스템을 구분할 때만 `actor`와 `participant`를 구별한다. 모양으로 책임을 부여하지 않는다.
- 메시지만으로 책임·배포 경계·장기 의존성을 추론하지 않는다.
- 동명 참여자는 고유 ID와 설명으로 구분한다.
- 참여자 메타데이터·새 표시 기능은 대상 렌더러에서 파싱과 출력을 확인한다.

## Message Semantics

화살표는 원문의 **송신자·수신자·순서·메시지 의미**를 담는다.

- 요청·응답이 모두 있을 때만 왕복으로 그린다. 대칭을 위해 acknowledgement나 return을 넣지 않는다.
- 원문이나 자체 표기 규칙에 차이가 명시돼야 실선·점선·화살촉·신호에 프로토콜 의미를 부여한다.
- 성공 여부가 레이블에 없으면 점선 응답을 `success`, 실선 화살표를 `blocking call`로 단정하지 않는다.
- Self-message는 실제 재귀·자기 처리에만 쓴다. 단순 내부 계산용 노드로 쓰지 않는다.
- 행위자의 생성·소멸은 원문에 근거해야 한다. 첫 등장만으로 `create`를, 마지막 메시지만으로 `destroy`를 넣지 않는다.

## Fragments Are Behavioral Claims

`alt`, `opt`, `loop`, `par`, `critical`, `break`는 동작을 명시하는 fragment다. 배치용이 아니다.

```mermaid
sequenceDiagram
    actor Operator
    participant API
    participant Validator
    participant Store

    Operator->>API: Start validation
    par Load contract
        API->>Store: Read contract
        Store-->>API: Contract
    and Scan dataset
        API->>Validator: Profile dataset
        Validator-->>API: Profile
    end

    loop Each configured rule
        API->>Validator: Evaluate rule
        Validator-->>API: Finding
    end

    critical Persist evidence
        API->>Store: Save report
        Store-->>API: Stored
        API-->>Operator: Validation complete
    option Store unavailable
        API-->>Operator: Retry later
    end
```

- `alt`/`else`는 원문의 대안 경로다. 원문에 없는 guard를 넣거나 선택 분기를 무조건 실행으로 바꾸지 않는다.
- `opt`는 선택적 상호작용이다. 생략한 세부 사항에 `opt`를 쓰지 않는다.
- `loop`는 원문에 반복 조건이나 단위가 있을 때만 쓴다. 추측으로 만들지 않는다.
- `par`는 병렬 진행 가능성이다. 선언 순서를 전체 실행 순서로 보지 않는다. 순서 미지정도 병렬을 뜻하지 않는다.
- `critical`은 필수 실행 구간과 조건별 처리에만 쓴다. 강조용이 아니다.
- `break`는 조건 충족 시 중단이다. 오류 주석·빨간색 강조용이 아니다.

## Activation Is Not Duration Evidence

참여자가 실제 처리 중이라는 근거가 있을 때만 activation bar를 쓴다.

- 높이로 지연·CPU 시간을 재지 않는다.
- `activate`/`deactivate`는 처리 범위에 맞춘다. 배치용으로 늘리거나 줄이지 않는다.
- 중첩 activation은 재진입·중첩 호출 등 근거를 확인한다.
- 비활성 참여자를 다시 비활성화하면 오류가 날 수 있다. 문법과 처리 범위를 함께 검증한다.

## Sequence Numbering Is Presentation

지원 시 `autonumber`의 시작값·증분을 지정할 수 있다. 번호는 **표시 순서 참조용**이다. 원문의 고정 ID로 쓰지 않는다.

```mermaid
sequenceDiagram
    autonumber 10 0.5
    participant Client
    participant API
    participant Worker

    Client->>API: Submit job
    API->>Worker: Start processing
    Worker-->>API: Processing result
    API-->>Client: Return status
```

본문에서 참조한 번호는 편집 후 재확인한다. 문서 간 식별이 필요하면 원문 ID를 레이블·표에 따로 둔다.

## Splitting Large Sequence Diagrams

참여자·메시지가 많아 추적이 어려우면 **시나리오·fragment·책임 경계**별로 개요와 상세를 나눈다. 기존 상호작용은 생략·재배치할 수 있다. 새 메시지는 만들지 않는다.

```mermaid
sequenceDiagram
    participant Source
    participant Transform
    participant Quality
    participant Delivery

    Source->>Transform: Send input
    Transform->>Quality: Send transformed data
    alt Checks pass
        Quality->>Delivery: Release approved data
    else Checks fail
        Quality-->>Transform: Request correction
    end
```

- 개요의 선택·조건부 메시지에는 guard도 남긴다.
- 실패 전용 경로를 정상 경로의 후속 절차로 붙이지 않는다.
- `par`를 나눠도 분기 간 순서를 지어내지 않는다.
- 상세에서 참여자를 빼도 송수신자는 바꾸지 않는다.
- 읽기 어려우면 참여자 약 5개, 메시지 약 12개, fragment 중첩 2단계를 분할 검토 기준으로 삼는다. 유효성 한도는 아니다.

## Renderer-Sensitive Review

문법과 **상호작용 순서**를 따로 검증한다.

1. 참여자·송수신자의 원문 일치 여부
2. 재배치 후 선언 순서와 실제 순서 일치 여부
3. 임의 응답·acknowledgement·실패 메시지 유무
4. `alt`/`opt`/`loop`/`par`/`critical`/`break`의 실제 동작 반영과 장식용 오용 여부
5. `par`를 전체 순서나 동시 실행 보장으로 오인할 위험
6. Activation의 처리 범위와 지연·소요 시간 혼동 가능성
7. Autonumber의 고정 ID·업무 순번 오용 여부
8. 행위자 생성·소멸과 화면 등장·퇴장 구분
9. 분할 후 조건·참여자·메시지 방향 보존 여부
10. 대상 렌더러의 참여자 메타데이터·새 문법·중첩 fragment 출력 안정성

흐름을 잇기 위해 메시지를 만들지 않는다. 원문 순서·조건을 복원하거나 더 직접적인 표현을 쓴다.

## Portable Fallback

Sequence Diagram 지원이 불안정하면 **순번·송수신자·메시지·조건 및 fragment 맥락**을 담은 상호작용 표를 쓴다. 정확한 순서보다 의존성·절차가 핵심이면 Flowchart/Swimlanes 등으로 직접 표현한다.
