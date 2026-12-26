# Timeline

> Timeline syntax와 version별 feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

소요 시간보다 **시기·이정표 순서와 시대 구분**이 중요하면 `timeline`을 쓴다. period는 텍스트다. 렌더러는 날짜를 파싱·정렬하거나 간격을 시간에 비례해 계산하지 않는다.

period에 어떤 문구든 쓸 수 있어도 절차 단계를 대신하지 않는다. `Plan → Build → Test`처럼 절차·전이가 핵심이면 Flowchart가 더 직접적이다.

## Basic: Ordered Milestones

```mermaid
timeline
    title Release history
    2024 : Baseline published
    2025 : Validation added
    2026 : Recovery workflow introduced
```

렌더러는 원문 순서를 그대로 쓴다. 실제 날짜가 있으면 변환 전에 시간순으로 정렬해 검증한다.

간격은 경과 시간에 비례하지 않는다. `2024 → 2025`와 `2025 → 2030`의 간격이 비슷해도 기간은 다르다.

## Temporal Precision, Order And Same-Period Events

레이블의 시간 정밀도는 원문을 넘지 않는다. `2025`만 있으면 `2025-01`이나 `2025-01-01`을 만들지 않는다. 추정 시점이나 불확실성이 중요하면 확정일처럼 쓰지 않는다.

선후가 불명확하면 선언 순서로 전체 순서를 정하지 않는다. 같은 시기이고 선후가 중요하지 않으면 함께 둔다. 그 외에는 순서의 불확실성을 표나 본문에 남긴다.

같은 시기의 사건 여럿을 한 period에 둘 수 있다.

```mermaid
timeline
    title Reliability program history
    2024-02 : Baseline measured
            : Two source failures observed
    2024-05 : Contract gaps confirmed
    2024-07 : Data contract adopted
    2025-04 : Validation rollout started
            : Tier-1 sources covered first
    2026-01 : Automated recovery enabled
```

한 period의 사건들은 **시기만 공유한다**. 시기와 사건을 잇는 화살표도 인과·의존·승인 관계를 뜻하지 않는다.

- 사건의 상하 위치만으로 인과·의존성·승인 순서·시기 내 순서를 단정하지 않는다.
- 공간을 줄이려고 다른 날짜의 사실을 합치지 않는다.
- 월 → 분기 → 연도로 단위를 넓히면 질문에 맞는지 확인한다. 해석에 영향을 주는 집계는 밝힌다.
- 시기 내 순서가 중요하면 원문이 뒷받침하는 더 작은 단위를 쓰거나 Sequence/Flowchart 등을 검토한다.
- 한 시기에 주석을 쌓지 않는다. 이유·세부 근거·설명은 본문·표로 옮긴다.

## Sections Are Contiguous Grouping

`section`은 **다음 section 직전까지 이어지는 period**를 묶는다. 시대·릴리스 세대·연속 단계에 쓴다. 병렬 lane이 아니다.

```mermaid
timeline
    title Reliability program evolution
    section Discovery
        2024-02 : Baseline measured
        2024-05 : Contract gaps confirmed
    section Decision
        2024-07 : Data contract adopted
        2025-01 : Reconciliation selected
    section Delivery
        2025-04 : Validation rollout
        2025-09 : Recovery API released
    section Operations
        2026-01 : First automated recovery
        2026-06 : Policy revised
```

책임자·팀·workstream별로 모으려고 시간 순서를 바꾸지 않는다. 같은 section 레이블을 lane처럼 재사용하지 않는다. 범주가 교차하면 section을 줄이거나 별도 Timeline·표 등으로 바꾼다.

## Decision History Without Invented Causality

결정 이력을 보여줘도 **결정 이유나 근거 관계는 간선으로 표현하지 않는다.** 근거와 결정은 각각 실제 시기에 둔다.

```mermaid
timeline
    title Project decision history
    section Evidence
        2025-01 : Source schema reviewed
        2025-03 : Reconciliation failures observed
    section Decision
        2025-04 : Quality gate approved
    section Delivery
        2026-02 : Recovery API released
```

원문이 `evidence → decision`을 명시하면 본문·별도 관계도로 설명한다. 과거 근거를 나중 이정표의 두 번째 사건으로 옮겨 동시 발생을 암시하지 않는다.

## Direction And Viewport

Mermaid v11.14+는 `LR`과 `TD`를 지원한다. 배치만 바뀌고 원문 순서와 시간 순서는 유지된다.

```mermaid
timeline TD
    title Release history
    2024 : Baseline published
    2025 : Validation added
    2026 : Recovery workflow introduced
```

세로 화면에서 LR이 너무 넓으면 `TD`를 **후보로 검토**한다. TD도 세로로 배치할 뿐 폭이 좁아지거나 출력이 안정된다는 보장은 없다. 대상 렌더러의 TD 지원을 확인한다. 출력에서 축·사건 연결선 표식·레이블 줄바꿈·section 폭·전체 화면을 검증한다. 불안정하거나 더 복잡하면 LR·분할·대체 표현으로 돌아간다.

## Choosing Timeline Versus Other Types

- **Timeline**: 이정표·시기·시대 순서와 연속 구간
- **Gantt**: 기간·중첩·시작일과 종료일·의존성·비례 시간축
- **Sequence / Flowchart**: 메시지 순서·절차 전이·인과·분기
- **Table**: 정확한 시각·정렬 가능한 기록·반복 범주·여러 필드 비교

간격·section 배치로 기간이나 병렬적인 책임 분담을 암시하지 않는다.

## Renderer-Sensitive Review

문법·시간의 정확성·표시 안정성을 따로 검증한다.

1. 표시 순서와 원문의 시간 순서 일치 여부
2. 레이블·선언 순서가 암시하는 과도한 시간 정밀도
3. 단위 변경으로 별개 사건을 한 시점에 합칠 위험
4. 축·사건 연결 화살표를 인과·의존 관계로 오인할 여지
5. 범주가 교차할 때 시간 순서를 바꾸거나 section을 lane처럼 재사용할 위험
6. 대상 렌더러의 LR/TD 지원과 실제 화면 가독성
7. 한 시기의 많은 사건·긴 레이블로 인한 과도한 간격·높이
8. 긴 제목으로 인한 과도한 폭·축소

스타일로 문제를 가리지 않는다. 제목·레이블 축약, 상세 분리, 근거 있는 시간 단위, section 축소, 방향 변경, 분할을 먼저 검토한다.

## Rules

- period의 날짜 파싱·자동 정렬을 가정하지 않는다.
- 레이블이 시간 순서를 나타내지 않으면 절차도를 Timeline으로 대체하지 않는다.
- 원문이 뒷받침할 때만 선언 순서를 시간 순서로 쓴다. 정밀도를 높이지 않는다.
- 간격을 경과 시간으로 보지 않는다.
- 연결선을 인과·의존 관계로 보지 않는다.
- 한 period의 사건은 시기만 공유한다. 설명을 쌓지 않는다.
- section은 연속 구간용이다. 반복 범주의 병렬 lane으로 쓰지 않는다.
- 근거·결정·결과의 실제 시점을 유지한다.
- TD는 배치 옵션이다. 의미나 출력 안정성을 보장하지 않는다.
- 기간·중첩·의존성·비례 시간축이 중요하면 더 직접적인 유형을 쓴다.

## Portable Fallback

Timeline이나 필요한 방향의 지원이 불안정하면 원문 순서·시간 정밀도·의미 있는 section을 보존한 번호 목록이나 표를 쓴다. 기간·중첩이 중요하고 의미를 지킬 수 있으면 Gantt를 쓴다. 간격·화살표를 실제 시간 척도나 인과관계로 재현하지 않는다.
