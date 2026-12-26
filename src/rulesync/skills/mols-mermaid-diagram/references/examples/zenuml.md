# ZenUML

> ZenUML과 Mermaid `sequenceDiagram`은 문법이 다르다. 실제 대상의 ZenUML 지원 여부는 [배포본과 렌더링 결과](#actual-render-is-the-acceptance-gate)로 판단한다.

코드형 호출 중첩·제어 흐름과 상호작용 순서가 핵심이고 대상이 지원하면 `zenuml`을 쓴다. 단순 순서를 코드처럼 보이게 하려고 쓰지 않는다.

## Basic: Explicit Participants And Async Messages

```mermaid
zenuml
    title Authentication events
    U as User
    A as API
    D as Database
    U->A: Credentials submitted
    A->D: User lookup requested
    D->A: User record available
    A->U: Token issued
```

`A->B`는 **비동기 메시지**다. 예제는 원문의 네 메시지가 모두 non-blocking일 때만 맞다. 단순 요청·응답을 미관상 왕복 화살표로 만들거나 blocking call을 `->`로 표시하지 않는다.

원문의 참여자와 메시지 순서를 보존한다. 코드처럼 보여도 구현 언어나 전송 프로토콜의 증거는 아니다.

## Message Kind Is Semantic

원문에 따라 sync, async, creation, reply를 구분한다.

- Sync method call — blocking call일 때만 사용
- `A->B`(async) — fire-and-forget/non-blocking일 때만 사용
- Creation — 객체·참여자 생성이 있을 때만 사용
- Reply — 실제 응답·반환이 있을 때만 사용. call stack 모양을 위해 반환을 만들지 않는다.
- 화살표만 보고 종류를 정하지 않는다. 원문에 sync/async 구분이 없으면 미확정으로 둔다.

## Nesting Represents Call Structure

`{}` 중첩은 sync/creation 호출 구조를 코드처럼 나타낸다.

```mermaid
zenuml
    title Recovery request
    @Actor Operator
    @Boundary API
    @Database Store

    Operator->API: Recovery request submitted
    API.validate() {
        result = Store.loadEvidence()
        if(result.complete) {
            API->Operator: Recovery accepted
        } else {
            API->Operator: More evidence required
        }
    }
```

`Operator->API`와 `API->Operator`는 비동기 메시지다. 동기 호출 `API.validate()` 안에서 `Store.loadEvidence()`를 동기로 호출한다.

- 원문에서 상위 호출 안에 하위 상호작용이 있을 때만 블록을 중첩한다.
- 다이어그램은 실행 코드가 아닌 상호작용 모델이다. 대입·메서드 표기만으로 실제 구현을 단정하지 않는다.
- `if`, loop, `par`, `try/catch/finally`, `opt`는 실제 행동 조건에만 쓴다.
- `par`는 순서 미정과 달리 병렬 실행을 뜻한다.
- `try/catch/finally`는 원문에 예외 처리 구조가 있을 때만 쓴다. 단순 실패 경로에 덧붙이지 않는다.

## Portable Fallback Must Preserve Meaning

이식성이 중요하거나 ZenUML 지원이 불확실하면 **상호작용 의미**를 보존해 `sequenceDiagram`으로 옮긴다.

원문에 `API.validate()` 발신자가 명시되지 않아 호출을 `Note`로 표시한다. 활성 구간은 검증 중 상호작용을 묶는다.

```mermaid
sequenceDiagram
    actor Operator
    participant API
    participant Store

    Operator-)API: Recovery request submitted (async)
    Note over API: API.validate() (sync)
    activate API
    API->>Store: loadEvidence() (sync)
    Store-->>API: Evidence
    alt Evidence complete
        API-)Operator: Recovery accepted
    else Evidence incomplete
        API-)Operator: More evidence required
    end
    deactivate API
```

- 활성 구간만으로 호출 구분이 어려우면 메시지나 `Note`에 이름과 종류를 밝힌다.
- async/creation/reply가 정확히 대응하지 않으면 글·표로 차이를 밝힌다.
- `try/catch/finally`를 `alt success/else failure`로 바꾸면 exception/finally 의미가 달라질 수 있다. 예외 흐름이 핵심이면 기계적으로 옮기지 않고 원래 의미를 따로 설명한다.
- 원문에 없던 acknowledgement, success branch, return을 추가하지 않는다.

## Comments Are Visible Documentation

Mermaid 공식 동작상 `// comment`는 메시지·fragment 위에 **설명문으로 표시될 수 있다**. 숨은 주석으로 보지 않는다.

- 노출하면 안 되는 내부 메모를 `//`에 쓰지 않는다.
- 긴 주석·문서가 참여자·메시지 배치를 압도하면 그림 밖 본문으로 옮긴다.
- renderer마다 표시가 다르므로 중요한 주석은 실제 대상에서 확인한다.

## Participant Annotators Are Presentation Plus Role Claim

`@Actor`, `@Boundary`, `@Database` 등은 참여자 역할을 나타낸다.

- 원문에 근거가 있는 역할만 쓴다.
- 도형으로 배포 경계·영속성 보장·UML stereotype 계약을 추론하지 않는다.
- 역할이 중요하지 않으면 plain participant를 우선한다.

## Actual Render Is The Acceptance Gate

- [Mermaid 13 표준 배포본](https://mermaid.js.org/config/migration)은 ZenUML을 내장하므로 외부 플러그인 등록이 필요 없다.
- Mermaid 12.4.1처럼 외부 플러그인을 쓰면 대상에 `@mermaid-js/mermaid-zenuml`을 등록했는지 확인한다.
- `mermaid.parse()`가 성공해도 실제 대상에서 렌더링한다. 제목·메시지·호출 중첩·분기·주석·참여자 표기를 원문과 대조한다.

## Viewport And Density

중첩이 깊어지면 폭과 높이가 함께 커진다.

- 메서드 중첩·loop·예외 구조는 한 그림에 몰지 않고 시나리오별로 나눈다.
- 폭을 줄이려고 참여자·메시지 순서를 바꾸지 않는다.
- 중첩을 풀면 호출·제어 의미가 바뀔 때는 분할을 우선한다.
- 같은 질문을 표준 Sequence Diagram으로 더 쉽게 표현할 수 있으면 ZenUML을 고집하지 않는다.

## Renderer-Sensitive Review

실제 렌더링과 상호작용 보존을 함께 검증한다.

1. 문법 취향과 코드형 중첩·제어 흐름의 필요성 구분
2. 참여자 식별과 메시지 순서의 원문 일치
3. `->` async와 sync/creation/reply 표기의 실제 메시지 종류 일치
4. `{}` 중첩과 실제 호출 구조 일치
5. `if`, loop, `par`, `try/catch/finally`와 실제 동작 일치
6. 역할 표기의 원문 근거와 도형이 암시하는 새 경계 유무
7. `//`를 숨은 주석으로 오용했는지 여부
8. `sequenceDiagram` 전환 후 조건·순서·참여자·핵심 메시지 종류 차이 보존
9. 원문에 없던 성공·반환·실패 경로 추가 여부
10. `mermaid.parse()` 외에 실제 대상의 문법·배치 확인

문법에 맞추려고 상호작용을 만들지 않는다. 문제가 있으면 원문에서 다룰 범위를 좁히거나 이식성이 더 높은 Sequence Diagram·표로 바꾼다.
