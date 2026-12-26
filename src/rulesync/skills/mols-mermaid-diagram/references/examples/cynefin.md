# Cynefin Diagram

> `cynefin-beta` 현재 syntax와 renderer 지원은 Mermaid 공식 문서에서 확인한다. Cynefin framework 의미는 Mermaid 문법보다 Cynefin current domain model과 source context를 우선한다.

**시스템·맥락에 맞는 의사결정 방식**을 고를 때 Cynefin을 쓴다. 고정된 업무 분류표나 일반 우선순위 표로 쓰지 않는다.

## Basic: Contextual Sense-Making

```mermaid
cynefin-beta
    title Data Platform Decisions

    complex
        "Discover a new data product"
        "Investigate emergent user behavior"

    complicated
        "Tune distributed query performance"

    clear
        "Rotate an expired credential"
        "Run a documented backfill"

    chaotic
        "Stop active data corruption"

    confusion
        "Unclassified production anomaly"
```

예제는 **현재 맥락의 판단**이다. `Rotate an expired credential`도 runbook·권한·failure mode가 불명확하면 Clear가 아닐 수 있다.

## Domain Meaning Is Contextual

Mermaid beta의 고정 키워드는 `complex`, `complicated`, `clear`, `chaotic`, `confusion`이다. 도메인은 원문 근거로 판단한다.

- **Clear**: 명확한 인과·대응, 표준·모범 사례 적용 가능
- **Complicated**: 인과 파악에 전문성이나 분석 필요
- **Complex**: 상호작용에서 생겨 사후에 더 잘 보이는 패턴
- **Chaotic**: 즉시 안정화 필요, 유효한 인과 전제 불가
- Mermaid의 **`confusion`**: 중앙 입력 키워드. Cynefin 공식 용어와 구분한다.

## Framework Versus Renderer Boundary

현재 Cynefin 자료와 Mermaid upstream 수정 논의에서 중앙 도메인은 **Aporetic**이다. Mermaid beta의 `confusion` 키워드·레이블은 이 구분을 온전히 담지 못한다.

- 문법상 `confusion`을 써도 원문의 `Aporetic`과 동의어로 취급하지 않는다.
- 용어가 핵심이면 글이나 표에 원문과 Mermaid 표기를 구분해 적는다.
- Mermaid의 사분면·경계 모양과 중앙 레이블을 공식 표기로 보지 않는다.
- beta 문법은 바뀔 수 있어 버전을 확인한다. 기억이나 upstream 제안만으로 미지원 `aporetic`을 쓰지 않는다.
- 정확성이 우선이고 렌더러가 의미를 놓치면 표나 원문에 맞는 정적 자료를 우선한다.

## Do Not Treat Domains As Intrinsic Task Types

- 같은 활동도 제약·지식·긴급도·환경에 따라 분류가 달라질 수 있다.
- 팀이나 시스템 전체를 `complex`, `chaotic` 등으로 단정하지 않는다. 판단한 맥락을 구체적으로 적는다.
- 필요하면 워크숍 가설·운영 관찰·합의한 판단 기준 중 어디에 해당하는지 밝힌다.
- 이견을 평균 내지 말고 불확실성이나 대립하는 해석을 남긴다.

## Domain Declaration Integrity

기본적으로 도메인마다 블록을 한 번만 선언한다.

- 같은 도메인을 다시 선언하면 현재 Mermaid DB가 기존 항목을 덮어쓸 수 있다.
- `complex` 항목이 많아도 한 블록에 모으거나 범위를 나눈다.
- 반복 선언을 파싱해도 데이터 보존이 보장되지는 않는다.

## Transitions Represent Domain Movement

전이는 도메인 간 이동이다.

```mermaid
cynefin-beta
    title Incident Sensemaking And Learning Loop

    complex
        "Probe unknown failure mode"
        "Run safe recovery experiments"

    complicated
        "Analyze repeated pattern"
        "Review architecture constraint"

    clear
        "Apply codified runbook"
        "Execute verified rollback"

    chaotic
        "Contain active corruption"
        "Disable unsafe publisher"

    confusion
        "Conflicting telemetry"

    confusion --> chaotic : "Impact confirmed"
    confusion --> complex : "Safe probe defined"
    chaotic --> complex : "Impact stabilized"
    complex --> complicated : "Repeatable pattern identified"
    complicated --> clear : "Runbook and guardrail verified"
    clear --> complicated : "Exception breaks the rule"
    clear --> chaotic : "Control failure causes collapse"
```

- 전이 레이블에 이동 근거·조건·학습 내용을 쓴다.
- 전이는 **양쪽의 개별 항목을 연결하지 않는다.** `Conflicting telemetry`의 이동을 추적하려면 전후 다이어그램이나 표에 항목 식별 정보를 남긴다.
- 전이는 workflow 단계·runtime 의존성·확정된 lifecycle과 구분한다.
- 이동 근거 없이 “성숙하면 Complex → Complicated → Clear” 같은 선형 경로를 자동으로 넣지 않는다.
- `clear --> chaotic` 같은 붕괴는 실제 위험 설명에만 쓴다.
- 전이 문법이 dynamic/liminal movement까지 모두 담는다고 보지 않는다.

## Domain Placement Is Fixed Presentation

도메인 위치는 선언 순서와 무관하게 고정된다.

- 선언 순서와 우선순위·성숙도·전이 순서를 구분한다.
- Complex/Complicated/Clear/Chaotic 위치를 조직용 사분면으로 재정의하지 않는다.
- 경계 굴곡·색·면적은 항목 수·위험도·확률과 무관하다.
- 화면의 경계 모양에 공식 의미를 부여하지 않는다.
- 테마·설정을 바꿔도 분류와 전이 의미는 유지한다.

## Confusion And Density

중앙 `confusion` 영역은 작아 표시할 수 있는 항목 수가 적다.

- 아직 판단하지 못한 맥락을 빨리 드러내 후속 판단에 넘긴다. 중앙에 항목을 쌓지 않는다.
- 중앙에 다 못 담은 항목은 overflow badge로 요약될 수 있다. 항목 식별이 중요하면 대상 렌더러에서 확인한다.
- 네 주요 도메인도 긴 목록이 넘칠 수 있다. 수를 줄이려고 다른 맥락을 한 레이블로 합치지 않는다. 시나리오·팀·시점별 분리를 검토한다.

## Empty Domains And Completeness

빈 도메인이 조직 내 업무·맥락의 부재를 증명하지 않는다.

- 워크숍 표본과 전체 목록을 구분한다.
- 일부만 선언해도 위치는 고정된다. 빈자리를 과해석하지 않는다.
- 전체 포트폴리오 분석이 필요하면 원본 표와 대조해 범위를 검증한다.

## Self-Loops And Repeated Context

현재 Mermaid는 self-loop를 무의미한 관계로 보고 생략한다.

- 상태 유지를 self-loop로 그리지 않는다.
- 도메인 내 변화가 핵심이면 항목 레이블·글·별도 절차도를 쓴다.
- Cynefin 전이만으로 항목 이력을 추적하지 않는다.

## Viewport And Renderer Review

Cynefin은 고정 형상을 쓴다.

- 세로 화면에 맞춰 도메인 형상과 관계를 바꾸지 않는다.
- 레이블이 안 읽힐 정도로 줄이기보다 범위를 좁히거나 표를 쓴다.
- visual regression이 중요하면 경계·설정 seed 등을 대상에서 확인한다. seed와 굴곡은 표시용이다.

## Renderer-Sensitive Review

문법과 별도로 **맥락 판단의 정확성**을 다음 항목으로 검증한다.

1. 고정 업무 속성이 아닌 항목별 현재 맥락
2. 분류의 원문 근거와 필요한 불확실성 표시
3. 원문의 Aporetic/Confused와 Mermaid `confusion`의 정확한 구분
4. 도메인별 단일 선언과 기존 항목 보존
5. 실제 이동·근거와 workflow·runtime 연결의 구분
6. 특정 항목의 이동을 표시할 때 동일 항목임을 입증할 근거
7. 근거 없이 추가한 선형 성숙 경로나 붕괴 여부
8. 선언·표시 위치, 색, 경계 모양을 우선순위·크기·확률·공식 의미로 오해할 여지
9. 중앙 overflow·주요 도메인 밀도로 가려진 항목
10. 빈 도메인·부분 자료를 조직 전체 목록으로 오해할 여지
11. 정확한 이력·절차가 필요한데 Cynefin으로 대체했는지 여부

문제가 있으면 분류를 강제하지 않는다. 맥락과 근거를 좁히거나 불확실성을 유지하며 다른 표현을 병행한다.

## Portable Fallback

Cynefin을 지원하지 않거나 용어 보존이 어려우면 표에 **맥락·항목, 원문 도메인명, 렌더러 용어가 다를 때의 대응 관계, 판단 근거, 확신도·불확실성, 이동 근거**를 남긴다. 정확한 workflow나 lifecycle이 핵심이면 Flowchart/State/Timeline 등 직접적인 표기를 쓴다.
