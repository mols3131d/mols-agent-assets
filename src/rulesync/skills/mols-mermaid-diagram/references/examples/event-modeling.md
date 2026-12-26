# Event Modeling

> `eventmodeling`의 현재 DSL, renderer behavior와 feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

**UI/automation → command/read model → event**의 정보 흐름을 시간순으로 볼 때 `eventmodeling`을 쓴다. 단순 메시지 순서나 일반 절차에는 쓰지 않는다.

DSL은 일부 관계를 **자동 추론**한다. 선언 순서·reset frame·source 지정이 모델의 의미를 바꿀 수 있다.

## Basic: State Change

```mermaid
eventmodeling
    tf 01 ui IncidentUI
    tf 02 cmd CreateIncident
    tf 03 evt IncidentCreated
```

UI 동작 → command → event 기록의 상태 변화다. call stack·latency·전송 프로토콜까지 뜻하지 않는다.

## Time Frame Identity Versus Order

Time Frame 번호는 구분과 참조를 위한 **다이어그램 내 고유 ID**다. 시간순을 정하지 않는다.

- `tf 10`을 `tf 20`보다 먼저 선언해도 된다. 선언 순서로 시간축과 추론 맥락이 정해진다.
- 번호순 재배치는 추론 결과를 바꿀 수 있어 단순 서식 변경으로 보지 않는다.
- 번호 변경 시 `->>` 참조도 검증한다.
- 같은 entity ID가 여러 시점에 나타나도 이름만 보고 프레임을 합치지 않는다.

## Inferred Relations Need Evidence

일반 프레임에 source 참조가 없으면 주변 선언과 swimlane으로 관계를 추론할 수 있다. 원문 근거는 따로 확인한다.

- `UI → Command → Event`에 원문 근거가 있으면 추론을 활용한다.
- 인접한 선언에 실제 정보 흐름이 없으면 추론에 맡기지 않는다.
- 프레임 이동이나 entity type·namespace 변경은 추론한 source를 바꿀 수 있어 의미 변경으로 검토한다.
- 자동 연결을 인과의 증거·동기 호출·확정된 처리 순서로 해석하지 않는다.

## Reset Frames And Explicit Sources

`rf`/`resetframe`은 **자동 추론을 끊는다**. 여백용으로 쓰지 않는다.

```mermaid
eventmodeling
    tf 01 ui IncidentUI
    tf 02 cmd CreateIncident
    tf 03 evt IncidentCreated

    rf 04 evt RecoveryRecorded
    tf 05 rmo IncidentSummary ->> 03 ->> 04
    tf 06 ui IncidentUI ->> 05
```

`RecoveryRecorded`를 앞선 추론에서 분리한다. read model의 source로 `IncidentCreated`와 `RecoveryRecorded`를 명시한다. 마지막 UI도 source를 지정해 자동 추론을 피한다.

- `rf` 뒤 새 흐름은 원본 모델에 근거해야 한다.
- `->>`가 의도한 Time Frame ID를 가리키는지 확인한다. 누락·번호 변경 오류에 유의한다.
- 직접 지정한 source도 DSL의 entity type별 흐름을 따른다. 표기에 맞춰 원문의 command/event/read-model/UI/processor 역할을 바꾸지 않는다.
- 복수 source는 “모두 필요”, “OR”, “AND” 등을 자동으로 뜻하지 않는다. 중요한 조건은 글이나 별도 규칙으로 밝힌다.

## Entity Types And Namespaces

`ui`, `pcr`/`processor`, `cmd`/`command`, `rmo`/`readmodel`, `evt`/`event`는 역할이 다른 유형이다. 장식용으로 바꾸지 않는다.

- 근거 없이 Command와 Event, Read Model과 UI를 맞바꾸지 않는다.
- namespace는 swimlane 그룹에 영향을 주는 모델 ID다. 배치용으로 만들지 않는다.
- namespace·lane 동작은 버전에 따라 다르다. namespace가 반복되거나 여러 유형과 결합되면 대상 렌더러에서 그룹을 확인한다.
- swimlane의 세로 순서·간격은 bounded context 우선순위·소유권 서열·기간과 무관하다.

## Data Examples Are Not Schema Contracts

인라인 데이터와 `data` 블록은 프레임에 예시를 붙인다.

- 예시 값과 schema·type 선언을 구분한다.
- 타입 표기가 있어도 렌더러의 타입 검증을 전제하지 않는다.
- 원문에 없는 필드로 payload를 채우지 않는다.
- 시간축이 가려지면 핵심 흐름의 필드만 남기고 나머지는 schema·spec으로 분리한다.
- 데이터 표시는 버전에 따라 다르다. 예시가 핵심이면 대상 렌더러에서 잘림·줄바꿈·참조 해석을 확인한다.

## Choosing Event Modeling

Event Modeling은 일시적인 구현 세부 사항보다 **정보 변화, 사용자에게 보이는 흐름, read model 흐름**을 설명하기에 적합하다.

- 정확한 메시지·호출 순서에는 Sequence Diagram을 쓴다.
- 일반 절차·의사결정·retry·handoff에는 Flowchart/Swimlanes를 검토한다.
- event stream·command·read model·automation의 관계에는 Event Modeling을 유지한다.

## Viewport And Density

시간축이 길고 namespace·swimlane이 많을수록 폭이 커진다.

- 모든 bounded context·시나리오를 담기보다 state-change/state-view/translation 등 질문별로 나눈다.
- 폭을 줄이려고 선언 순서를 바꾸거나 추론한 연결을 지우지 않는다.
- 공간이 좁아도 모델 entity·명시한 source frame·reset 경계는 남긴다. 인라인 데이터는 줄여도 된다.

## Renderer-Sensitive Review

문법과 **추론의 정확성**을 따로 검증한다.

1. 단순 절차와 Event Modeling의 정보 흐름 질문 구분
2. Time Frame 번호의 유일성과 명시적 참조 대상의 정확성
3. 선언 순서와 번호순 구분
4. 추론한 관계의 원문 근거와 재배치로 인한 의도치 않은 변화
5. 추론을 끊을 위치의 `rf`와 여백용 오용 여부
6. 단일·복수 source `->>`의 원본 관계 및 DSL의 entity type별 흐름 준수
7. UI, processor, command, read model, event별 역할 일치 여부
8. namespace와 모델 그룹의 일치 여부, 렌더러의 현재 swimlane 동작
9. 예시 데이터와 공식 schema·검증된 payload의 구분
10. 연결·시간축 위치를 동기 호출·latency·인과로 오해할 여지
11. 너무 넓을 때 의미상 순서를 유지할 시나리오·패턴별 분리 검토

잘못된 관계를 추론으로 숨기지 않는다. reset·source 지정이나 더 직접적인 표기로 원문을 표현한다.

## Portable Fallback

Event Modeling 지원이 불안정하면 표나 Flowchart에 **프레임 순서, entity type, event/command/read-model ID, reset 경계, 명시한 source 관계**를 남긴다. 정확한 메시지 순서에는 Sequence Diagram을 쓴다.
