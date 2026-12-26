# Requirement Diagram

> `requirementDiagram`의 현재 syntax, styling, direction 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

요구사항 간 또는 요구사항과 문서화한 요소 간 **유형별 추적**에는 `requirementDiagram`을 쓴다. SysML 계열의 요구사항·관계 유형을 쓰므로 간선의 의미가 일반 의존성보다 강하다.

원문에 “관련 있다”고만 쓰였으면 `satisfies`, `verifies`, `derives`, `refines` 등을 추론하지 않는다. 유형 근거가 없으면 Flowchart나 추적표가 더 정확할 수 있다.

## Basic: Requirement Satisfaction

```mermaid
requirementDiagram
    requirement freshness_req {
        id: "FR-01"
        text: "Published data is less than 24 hours old"
        risk: high
        verifymethod: test
    }

    element freshness_check {
        type: "automated check"
        docRef: "tests/freshness"
    }

    freshness_check - satisfies -> freshness_req
```

원본 모델에 `freshness_check`가 `FR-01`을 충족한다는 **satisfies** 관계가 명시됐다고 가정한다. 테스트가 있다는 이유만으로 구현이 요구사항을 충족한다고 단정하지 않는다.

## Requirement Identity And Fields

요구사항의 **name**과 본문의 `id:`를 구분한다.

- 간선 양 끝은 요구사항·요소 선언의 **name**을 참조한다.
- 선언 이름은 고유해야 한다. 중복 선언을 별도 요구사항으로 보지 않는다.
- 파싱에 성공해도 모든 출발·도착 이름을 실제 요구사항·요소 선언과 대조한다.
- `id:`는 원문의 요구사항 ID다. 이름을 줄여도 표시 ID와 요구 문구를 임의로 바꾸지 않는다.
- 유형·`risk`·`verifymethod`는 원문을 따른다. 누락 시 `low`, `test` 같은 기본값을 만들지 않는다.
- 공백·문장 부호·Mermaid 키워드가 든 사용자 값은 따옴표로 감싸 파싱의 모호성을 줄인다.
- 원문의 표시 ID가 잘못 중복됐어도 그림에서 임의로 고치지 않는다. 원문을 수정하거나 모호성을 보고한다.

## Typed Traceability

**원본 추적 모델이 각 관계의 유형과 방향을 명시했다고 가정한다.**

```mermaid
requirementDiagram
    functionalRequirement export_req {
        id: "FUNC-01"
        text: "Export approved data"
        risk: high
        verifymethod: test
    }

    performanceRequirement latency_req {
        id: "PERF-02"
        text: "Export completes within 10 minutes"
        risk: medium
        verifymethod: demonstration
    }

    element export_service {
        type: "service"
        docRef: "src/export_service"
    }

    element load_test {
        type: "test suite"
        docRef: "tests/export_load"
    }

    export_service - satisfies -> export_req
    load_test - verifies -> latency_req
    export_req - traces -> latency_req
```

`contains`, `copies`, `derives`, `satisfies`, `verifies`, `refines`, `traces`는 서로 대체할 수 없다. 원본 모델의 관계명과 방향을 유지한다. 일반 아키텍처 의존성이나 호출에 이 관계를 쓰지 않는다.

## Direction Is Presentation

`direction TB|BT|LR|RL`은 배치만 바꾼다. 출발·도착·유형은 그대로다.

세로 화면에서 `LR`이 너무 넓어도 `A - satisfies -> B`의 양 끝과 유형을 보존한다. 지원하는 방향·분할·표를 검토한다.

파서/DB와 최종 SVG의 방향을 따로 검증한다. 대상 출력의 화살촉과 레이블로 출발·도착을 확인한다.

## Traceability Completeness

전체 추적 행렬과 질문에 필요한 부분집합을 구분한다.

- 일부 요구사항·요소만으로 전체를 포괄한다고 주장하지 않는다.
- `verifies`가 없다고 “검증되지 않았다”고 단정하지 않는다. 먼저 전체 검증 행렬인지 확인한다.
- 화면에 맞춰 원문이 요구한 안전상 필수 추적을 빼고 전체로 제시하지 않는다.
- 복잡하다는 이유로 병렬 관계를 일반 간선 하나로 합치지 않는다.

## Styling And Emphasis

스타일·클래스는 표시용이다. 위험·검증 상태·통과 여부·책임을 채우기 색만으로 전달하지 않는다.

위험·검증 방법은 원문에 근거해 요구사항 본문 필드에 적는다. 강조는 보조용이다.

## Renderer-Sensitive Review

문법과 **추적 관계의 정확성**을 따로 검증한다.

1. 요구사항·요소 선언 이름의 고유성과 간선 참조의 유효성
2. 이름·표시 `id:`·문구의 원문 식별 정보 보존 여부
3. 유형·위험·검증 방법의 원문 근거
4. 모든 관계 유형·출발·도착의 원본 모델 일치 여부
5. 단순 의존성을 `satisfies`·`verifies`·`derives`·`refines` 등으로 과장할 위험
6. 양 끝의 선언 이름 참조와 표시 ID 오용 여부
7. 대상 출력의 화살촉·레이블이 가리키는 출발·도착의 정확성
8. 일부만 보고 전체 요구사항·검증을 포괄한다고 오인할 여지
9. `direction`·스타일을 관계·위험·상태로 오인할 여지
10. 따옴표가 필요한 문구와 파서 키워드의 충돌 여부
11. 읽기 어려울 때 관계 삭제 대신 요구사항 주제별 분할·추적표 검토

관계의 의미를 약화하지 않는다. 원문의 추적 의미를 지킬 표현을 쓴다.

## Portable Fallback

Requirement Diagram 지원이 불안정하면 **요구사항 ID·문구·유형, 요소 식별 정보, 관계 유형·방향**을 담은 추적표를 쓴다. 유형 없이 의존성만 중요하면 Flowchart를 쓴다.
