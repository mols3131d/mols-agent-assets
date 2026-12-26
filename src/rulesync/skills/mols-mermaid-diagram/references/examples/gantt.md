# Gantt

> Gantt syntax와 version별 feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

**시작·종료, 기간, 중첩, 일정 의존성**이 핵심이면 `gantt`를 쓴다. 사건 순서만 보면 Timeline을, 의존 구조까지 추적하면 Flowchart나 보조 표를 검토한다.

## Basic: Source-Backed Schedule Snapshot

```mermaid
gantt
    title Migration status as of 2026-08-03
    dateFormat  YYYY-MM-DD
    axisFormat  %m/%d
    todayMarker off
    section Preparation
    Inventory      :done, inventory, 2026-08-01, 2d
    Backfill       :active, backfill, after inventory, 3d
    section Verification
    Reconciliation :verify, after backfill, 2d
```

`done`과 `active`는 날짜가 아닌 **원본 snapshot의 상태**를 따른다. 재현용 정적 예제에서 오늘 날짜가 불필요하면 `todayMarker off`를 검토한다.

## Explicit Schedule Relationships

시작을 생략하면 기본적으로 직전 작업 종료 뒤에 배치된다. 이 순서도 일정이므로 행 정렬용으로 쓰지 않는다.

일정 관계가 중요하면 원문에 근거한 시작 시점이나 `after`를 우선한다.

```mermaid
gantt
    title Release readiness
    dateFormat  YYYY-MM-DD
    axisFormat  %m/%d
    todayMarker off
    section Foundation
    Contract locked     :milestone, contract, 2026-08-05, 0d
    Schema migration    :migration, after contract, 4d
    Fixture preparation :fixtures, after contract, 3d
    section Validation
    Unit checks         :checks, after migration, 2d
    Data reconciliation :reconcile, after migration, 3d
    section Release
    Go-live review      :review, after checks reconcile, 1d
    Release             :milestone, release, after review, 0d
```

`after checks reconcile`처럼 선행 작업이 여럿이면 ID 순서와 무관하게 **가장 늦은 종료 시점 뒤**에 시작한다. 이 fan-in은 일정 제약이며 의존 화살표는 없다.

- 각 참조 ID가 작업 하나에만 대응하는지 확인한다.
- 미해결 참조도 명확한 오류 없이 렌더링될 수 있다.
- cycle·참조 오류 탐지를 렌더러에 맡기지 않는다.
- `section`과 행 순서는 의존성·소유권·병렬 실행의 근거가 아니다.

의존 그래프나 cycle·fan-in·fan-out 추적이 핵심이면 같은 일정의 Flowchart나 선행 작업 표를 곁들인다.

## Working Calendar And Date Integrity

`excludes` 등은 **기간 계산을 바꾼다**. 원문에 휴무일 규칙이 있을 때만 쓴다.

```mermaid
gantt
    title Business-day rollout
    dateFormat  YYYY-MM-DD
    axisFormat  %m/%d
    excludes    weekends
    todayMarker off
    section Delivery
    Prepare :prep, 2026-08-03, 3d
    Rollout :rollout, after prep, 3d
```

기간을 지정한 작업에 제외일이 끼면 Mermaid는 근무 기간을 유지하려고 종료를 늦춘다. 달력 추가·삭제로 후속 `after` 작업의 시작도 바뀔 수 있다.

- `dateFormat`은 원문 정밀도에 맞춘다. 더 정밀한 시각을 만들지 않는다.
- 같은 일정에서 date-only와 date-time을 임의로 섞거나 lenient parsing에 의존하지 않는다.
- 원문의 기준이 시작·종료인지 기간인지 구분한다. 표기를 바꿔도 근무일 기준은 유지한다.
- `excludes`·달력 예외·시간대가 중요하면 대상 렌더러에서 계산값과 막대 끝을 검증한다.

달력을 정확히 반영하기 어려우면 날짜를 임의로 고치지 말고 원본 일정표를 쓴다.

## Schedule Uncertainty

막대 위치와 길이는 확정 일정처럼 보인다. 잠정 날짜·예상 기간·범위만 있으면 한 값으로 확정하지 않는다.

- 계획값은 제목·설명에 **plan / estimate / as-of 기준**을 밝힌다.
- `3–5d`, `Q3 중`, `approval 이후 예상` 등 불확실성이 중요하면 확정 막대 하나로 줄이지 않는다.
- uncertainty band나 신뢰 구간 표시를 전제하지 않는다. 범위·가정은 표·글·별도 시나리오에 남긴다.

## Milestones, Gates And Criticality

사람이나 외부 절차의 승인이 일정 제약이면 milestone으로 표시할 수 있다. 승인 없이 gate 통과로 표시하지 않는다.

```mermaid
gantt
    title Backfill package
    dateFormat  YYYY-MM-DD
    axisFormat  %m/%d
    todayMarker off
    section Prepare
    Inventory       :inventory, 2026-08-01, 2d
    Dry run         :dryrun, after inventory, 2d
    Approval gate   :milestone, approval, after dryrun, 0d
    section Execute
    Backfill        :backfill, after approval, 3d
    Validate        :validate, after backfill, 2d
    Publish report  :report, after validate, 1d
```

Mermaid는 시작과 기간으로 milestone 위치를 정한다. **한 시점은 `0d`**로 지정해 기간에 따른 표시 이동을 막는다.

`crit`은 Mermaid가 계산한 critical path가 아니다. 원본 일정이나 명시적 계획 결정이 뒷받침할 때만 쓴다.

## Viewport And Density

시간축 비율은 핵심 정보다. 세로 화면에 맞춰 기간·중첩·절대 위치를 바꾸지 않는다.

- 일정이 넓으면 과도한 축소나 `compact` 적용 전에 단계별 개요·상세 분리를 검토한다.
- 분리해도 같은 작업의 ID·날짜·기간·선행 관계를 유지한다.
- `vert`는 소수의 공통 deadline·checkpoint에만 쓴다. 인접 표식·긴 레이블의 겹침을 출력에서 확인한다.
- 제목·section·작업 레이블이 시간축보다 넓으면 줄이거나 상세 내용을 글·표로 옮긴다.

## Renderer-Sensitive Review

파싱에 성공해도 문법과 별도로 **일정의 정확성**을 검증한다.

1. 작업 ID의 유일성과 `after`/`until`의 실제 참조 대상
2. 직전 작업 종료 뒤 자동 시작하는 관계의 원문 근거
3. 의존 그래프에서 근거 없는 간선·순환
4. 날짜 정밀도와 `dateFormat`의 일치 여부, 원문보다 정밀한 시각
5. 기간·명시한 종료·근무일 중 원본 기준의 유지 여부
6. 잠정·추정값과 확정·관측 일정의 구분
7. `excludes` 등 적용 후 종료·후속 시작과 원본 일정의 일치 여부
8. `done`·`active`·`crit`와 milestone/gate의 snapshot·계획 근거
9. 작업 메타데이터의 의도한 필드 수·생략 위치와 불필요한 쉼표
10. date-time, 달력 경계, 밀집한 `vert`, compact 조합의 실제 출력 가독성

스타일로 문제를 가리거나 날짜를 임의로 옮기지 않는다. 일정·참조 ID·달력 가정·표기부터 고친다.

## Portable Fallback

필요한 Gantt 기능의 지원이 불안정하면 **작업 ID, 작업, 시작, 종료/기간, 선행 작업, 상태, 달력 가정**을 표에 남긴다. 의존 구조가 핵심이면 Flowchart를 병행한다. 기간·중첩이 핵심이면 Timeline으로 단순화하지 않는다.
