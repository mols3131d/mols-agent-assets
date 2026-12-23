# ZenUML

> ZenUML은 Mermaid core sequence grammar와 다른 external diagram implementation 사용. 현재 syntax, lazy-loading integration, renderer 지원은 Mermaid 공식 문서와 실제 target에서 확인한다.

**Code-like call nesting과 control flow를 interaction order와 함께 읽는 것**이 핵심이고 target이 ZenUML 지원할 때 `zenuml` 사용한다. 단순 sequence를 코드처럼 보이게 하려고 선택하지 않는다.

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

ZenUML에서 `A->B`는 **async message**다. 예제는 source상 네 interaction 모두 non-blocking message일 때만 맞다. 단순 request/response를 미관상 왕복 화살표로 만들거나 blocking call을 `->`로 표현하지 않는다.

Participant와 message order는 source-backed interaction을 보존한다. Code-like appearance만으로 runtime implementation language나 transport protocol을 증명할 수 없다.

## Message Kind Is Semantic

ZenUML은 sync, async, creation, reply message를 구별해 표현할 수 있다.

- Sync method-call syntax는 source에 blocking call 의미 있을 때만 사용한다.
- `A->B` async syntax는 fire-and-forget/non-blocking interaction 확인 시에만 사용한다.
- Creation message는 source에 object/participant lifecycle creation 있을 때만 사용한다.
- Reply는 실제 response/return semantics 있을 때만 표현한다. 미관상 call stack 위해 return 발명하지 않는다.
- Arrow-style source를 ZenUML message kind에 기계적으로 대응시키지 않는다. 원래 notation에 sync/async 명시 없으면 uncertainty 유지한다.

## Nesting Represents Call Structure

ZenUML의 `{}` nesting은 sync/creation call structure를 코드처럼 명시한다.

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

예제에서 `Operator->API`와 `API->Operator`는 async message, `API.validate()`와 `Store.loadEvidence()`는 sync call/reply 구조다. Source가 message-kind 차이를 뒷받침해야 한다.

- Nested block을 단순 visual indentation으로 사용하지 않는다. Source상 parent call 안에서 child interaction 일어날 때만 중첩한다.
- Assignment-looking text나 method-call notation을 source code 사실로 확대 해석하지 않는다. Diagram은 interaction model이며 실행 가능한 program이 아니다.
- `if`, loop, `par`, `try/catch/finally`, `opt`는 실제 behavioral condition 표현 시에만 사용한다.
- `par`은 단순 unordered를 넘어 parallel execution을 주장한다.
- `try/catch/finally`는 source에 exception-handling structure 있을 때만 사용한다. 단순 failure path를 코드처럼 보이게 하려고 추가하지 않는다.

## Portable Fallback Must Preserve Meaning

문서 이식성 중요하거나 target ZenUML 지원 불확실하면 `sequenceDiagram` fallback 사용하되 **surface syntax가 아니라 interaction semantics**를 옮긴다.

위 예제 fallback은 standard Sequence Diagram과 ZenUML의 sync/async 구별 방식이 다름을 전제한다.

```mermaid
sequenceDiagram
    actor Operator
    participant API
    participant Store

    Operator->>API: Recovery request submitted
    activate API
    API->>Store: Load evidence
    Store-->>API: Evidence
    alt Evidence complete
        API-->>Operator: Recovery accepted
    else Evidence incomplete
        API-->>Operator: More evidence required
    end
    deactivate API
```

- Nested sync call은 activation/message order로 보존 가능하나 두 notation이 완전히 동일하다고 가정하지 않는다.
- ZenUML async/creation/reply semantics가 fallback target에 정확히 대응되지 않으면 companion prose/table로 차이 드러낸다.
- `try/catch/finally`를 `alt success/else failure`로 바꾸면 exception/finally semantics 달라질 수 있다. 정확한 exception flow가 핵심이면 기계적 fallback 만들지 말고 source semantics 별도 설명한다.
- fallback에서 acknowledgement, success branch 또는 return 새로 만들지 않는다.

## Comments Are Visible Documentation

ZenUML의 `// comment`를 일반 source-code hidden comment처럼 취급하지 않는다. Mermaid 공식 ZenUML 동작상 message/fragment 위에 **rendered documentation text**로 나타날 수 있다.

- Diagram에 노출하면 안 되는 내부 메모를 `//` comment로 숨기려 하지 않는다.
- 긴 comment/documentation block이 participant와 message layout 압도하면 diagram 밖 prose로 옮긴다.
- Comment rendering은 renderer마다 다르므로 중요 annotation은 actual target render 확인한다.

## Participant Annotators Are Presentation Plus Role Claim

`@Actor`, `@Boundary`, `@Database` 등 annotator는 participant role을 구체화한다.

- Source가 해당 role 뒷받침할 때만 사용한다.
- Annotator shape를 deployment boundary, persistence guarantee 또는 UML stereotype 계약으로 확대 해석하지 않는다.
- Role 중요하지 않으면 plain participant 우선해 visual vocabulary 줄인다.

## Actual Render Is The Acceptance Gate

현재 Mermaid ZenUML adapter의 core-side parser는 Mermaid API 충족용 **no-op parser**다. 실제 DSL parsing/rendering은 `@zenuml/core` renderer가 수행한다.

따라서:

- `mermaid.parse()` 성공만으로 ZenUML source 유효하다고 판정하지 않는다.
- Syntax, nesting, comment, annotator와 control-flow가 핵심이면 actual target render를 acceptance evidence로 사용한다.
- Target이 external diagram registration/lazy loading 미지원하면 `zenuml` declaration 맞아도 사용할 수 없다.
- 현재 integration은 experimental lazy-loading/async rendering 사용하므로 renderer/version portability 별도 확인한다.

## Viewport And Density

Code-like nesting 깊어지면 sequence width와 vertical depth 함께 커진다.

- Method nesting, loop와 exception structure를 한 diagram에 모두 넣기보다 scenario별로 나눈다.
- 폭 줄이려고 participant order나 message order 바꾸지 않는다.
- nested block 평탄화 시 call/control semantics 변하면 split 우선한다.
- 표준 Sequence Diagram이 같은 질문을 더 단순하게 표현하면 ZenUML 고집하지 않는다.

## Renderer-Sensitive Review

ZenUML은 **actual-render validity와 interaction fidelity** 함께 검증한다.

1. 단순 sequence syntax 취향 아닌 code-like nesting/control flow 때문에 ZenUML 선택했는가.
2. Participant identity와 message order가 source와 일치하는가.
3. `->` async와 sync/creation/reply syntax가 source의 실제 message kind와 일치하는가.
4. `{}` nesting이 단순 grouping 아닌 실제 call structure인가.
5. `if`, loop, `par`, `try/catch/finally`가 실제 behavior 나타내는가.
6. Annotator가 source-backed role 나타내며 visual stereotype로 새 boundary 만들지 않는가.
7. `//` comment를 hidden source comment로 오용하지 않았는가.
8. `sequenceDiagram` fallback이 condition, order, participant와 핵심 message-kind 차이 보존하는가.
9. Fallback이 source에 없던 success/return/failure path 만들지 않는가.
10. `mermaid.parse()` 외에 실제 target renderer에서 syntax와 layout 확인했는가.

문제 있으면 ZenUML 문법 맞추려고 interaction 발명하지 않는다. Source semantics 좁히거나 더 portable한 Sequence Diagram/table로 전환한다.
