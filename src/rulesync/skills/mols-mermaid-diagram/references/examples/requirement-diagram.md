# Requirement Diagram

> `requirementDiagram`의 현재 syntax, styling, direction 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

Requirement와 다른 requirement·documented element 간 **typed traceability**가 핵심이면 `requirementDiagram`을 사용한다. Mermaid requirement notation은 SysML 계열 requirement type과 relationship vocabulary를 쓰므로 edge 하나가 일반 dependency보다 강한 주장이다.

Source가 “관련 있다”만 명시하면 시각적 완성도를 위해 `satisfies`, `verifies`, `derives`, `refines` 같은 관계를 추론하지 않는다. Typed traceability 근거가 없으면 Flowchart나 traceability table이 더 정확할 수 있다.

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

예제는 source requirement model이 `freshness_check`가 `FR-01`을 **satisfies**한다고 명시한 전제다. Test 존재만으로 implementation이 requirement를 만족한다고 추론하지 않는다.

## Requirement Identity And Fields

Diagram의 requirement **name**과 requirement body의 `id:`는 역할이 다르다.

- Relationship endpoint는 requirement/element declaration의 **name**을 참조한다.
- Declaration name은 diagram 내 unique하게 유지한다. 같은 name을 두 번 선언해도 독립 requirement 두 개가 생긴다고 가정하지 않는다.
- 모든 relationship source/destination name이 실제 requirement 또는 element declaration으로 resolve되는지 확인한다. Parser의 relation text 수용만으로 endpoint integrity를 보장한다고 보지 않는다.
- `id:`는 source 소유 requirement identifier다. 이름을 줄여도 displayed ID와 requirement text를 임의 변경하지 않는다.
- Requirement type, `risk`, `verifymethod`는 source-backed metadata다. Source에 값이 없으면 `low`, `test` 같은 기본값을 발명하지 않는다.
- User-defined value에 whitespace, punctuation 또는 Mermaid keyword가 있으면 quote로 parsing ambiguity를 줄인다.
- 서로 다른 requirement의 displayed ID 중복이 source defect라면 diagram에서 조용히 정규화하지 않는다. 원 source를 고치거나 ambiguity를 보고한다.

## Typed Traceability

아래 관계는 **source trace model이 해당 type과 direction을 명시했다는 전제**다.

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

`contains`, `copies`, `derives`, `satisfies`, `verifies`, `refines`, `traces`는 서로 대체할 수 없는 edge label이다. Source model의 relation vocabulary와 direction을 그대로 보존한다. 일반 architecture dependency나 call relation을 이 vocabulary로 번역하지 않는다.

## Direction Is Presentation

`direction TB|BT|LR|RL`은 diagram layout을 바꾼다. Relationship의 source/destination 의미나 type을 뒤집지 않는다.

Portrait viewport에서 `LR`가 너무 넓어도 `A - satisfies -> B`를 다른 semantic edge로 바꾸지 않는다. Source/destination과 relation type을 유지하며 supported direction, split 또는 table fallback을 검토한다.

Relationship direction은 핵심 정보이므로 실제 target renderer에서 arrowhead와 label이 source/destination을 의도대로 보여주는지 확인한다. Parser/DB의 relation 방향과 최종 SVG의 시각적 방향은 별도 acceptance 조건이다.

## Traceability Completeness

Requirement diagram이 전체 trace matrix인지 질문에 필요한 subset인지 구분한다.

- 일부 requirement/element만 보여주는 diagram을 complete coverage 증거로 사용하지 않는다.
- `verifies` edge가 안 보여도 “검증되지 않았다”고 결론내리지 않는다. Diagram scope가 complete verification matrix인지 먼저 확인한다.
- Source가 요구하는 safety-critical trace를 viewport 때문에 임의 생략하고 complete diagram처럼 제시하지 않는다.
- Source에 parallel relationships가 있으면 시각적 복잡성만으로 generic edge 하나로 합치지 않는다.

## Styling And Emphasis

Style/class는 presentation layer다. Risk, verification status, pass/fail, ownership 같은 fact를 fill color에만 맡기지 않는다.

Risk나 verification method의 의미는 requirement body의 source-backed field가 담는다. Highlight는 해당 fact를 대체하지 않는 보조 표현으로만 사용한다.

## Renderer-Sensitive Review

Requirement Diagram의 syntax validity와 **traceability fidelity**를 따로 검증한다.

1. Requirement/element declaration name이 unique하고 모든 relationship endpoint가 실제 declaration으로 resolve되는가.
2. Requirement name, displayed `id:`, text가 source identity를 보존하는가.
3. Requirement type, risk, verification method를 source 없이 추론하지 않았는가.
4. 모든 relationship type과 source/destination이 source trace model에 존재하는가.
5. Generic dependency를 `satisfies`·`verifies`·`derives`·`refines` 같은 강한 relation으로 승격하지 않았는가.
6. Relationship endpoint가 displayed ID 대신 올바른 declaration name을 참조하는가.
7. 실제 target render에서 arrowhead와 relationship label이 의도한 source/destination을 정확히 전달하는가.
8. Diagram subset을 complete requirement/verification coverage로 해석하지 않았는가.
9. Layout `direction`이나 styling을 semantic edge, risk 또는 status로 오해하지 않았는가.
10. Quote가 필요한 user-defined text가 parser keyword와 충돌하지 않는가.
11. Dense trace graph가 읽기 어려우면 relationship 삭제 대신 requirement concern별 split이나 trace table을 검토했는가.

문제가 있어도 관계 type을 약한 의미로 재해석하지 않는다. Source의 trace semantics를 보존할 representation을 선택한다.

## Portable Fallback

Target renderer가 Requirement Diagram을 안정적으로 지원하지 않으면 **requirement ID/text/type, element identity, typed relationship와 direction**을 보존하는 traceability table로 전환한다. Typed relation이 불필요하고 일반 dependency만 중요하면 Flowchart를 사용한다.
