# Gantt

> Gantt syntax와 version별 feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

**start/end, duration, overlap과 schedule dependency**가 핵심이면 `gantt`를 사용한다. 사건 순서만 필요하면 Timeline을, dependency topology 추적이 필요하면 Flowchart나 companion table을 함께 검토한다.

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

`done`과 `active`는 날짜로 자동 추론하지 말고 **source snapshot의 상태**를 반영한다. 재현 가능한 static example에서 현재 날짜가 질문에 없으면 `todayMarker off`를 검토한다.

## Explicit Schedule Relationships

Mermaid Gantt는 start를 생략한 task를 기본적으로 이전 task의 end 뒤에 배치한다. 이 implicit sequencing도 실제 schedule claim이므로, 단순히 row를 보기 좋게 나열하려는 경우에는 의존하지 않는다.

Schedule relation이 중요하면 source가 뒷받침하는 explicit start 또는 `after`를 우선한다.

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

`after checks reconcile`처럼 여러 predecessor를 지정하면 start는 **가장 늦은 end** 뒤로 계산된다. 이 fan-in은 schedule constraint이며 dependency arrow를 그리지 않는다.

- 각 referenced task ID가 실제 task 하나에만 대응하는지 확인한다.
- unresolved reference가 항상 명확한 renderer 오류를 낸다고 가정하지 않는다.
- dependency cycle이나 잘못된 reference 탐지를 renderer에 의존하지 않는다.
- `section`과 row order를 dependency, ownership 또는 parallel execution의 증거로 해석하지 않는다.

Dependency graph 검토나 cycle·fan-in·fan-out 추적이 핵심이면 같은 schedule facts를 Flowchart나 predecessor table로 보조한다.

## Working Calendar And Date Integrity

`excludes` 같은 calendar rule은 **duration 계산을 바꾸는 schedule semantics**다. Source가 실제 non-working calendar를 정의할 때만 사용한다.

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

Duration-based task가 excluded day를 지나면 Mermaid는 지정한 working duration을 유지하려 end를 늦춘다. Calendar 추가·삭제 시 downstream `after` task의 start도 바뀔 수 있다.

- `dateFormat`은 source precision에 맞추고 미관상 더 정밀한 timestamp를 만들지 않는다.
- 같은 schedule에서 date-only와 date-time을 임의로 섞거나 lenient parsing에 의존하지 않는다.
- Source의 기준값이 start/end인지 duration인지 구분한다. 표현을 바꿔 working-calendar 의미를 변경하지 않는다.
- `excludes`·calendar exception·timezone이 중요하면 실제 target renderer에서 계산 결과와 bar endpoint를 검증한다.

Calendar behavior를 신뢰성 있게 표현할 수 없으면 날짜를 임의 보정하기보다 source schedule table을 fallback으로 사용한다.

## Schedule Uncertainty

Gantt bar의 정확한 위치와 길이는 강한 schedule claim으로 읽힌다. Source가 tentative date, approximate duration 또는 range만 주면 단일 exact value로 임의 확정하지 않는다.

- 계획값 사용 시 title이나 companion prose에 **plan / estimate / as-of 기준**을 밝힌다.
- `3–5d`, `Q3 중`, `approval 이후 예상`처럼 uncertainty가 중요하면 확정 bar 하나로 압축하지 않는다.
- Mermaid Gantt가 uncertainty band나 confidence interval을 표현한다고 가정하지 않는다. 필요한 범위·가정은 table/prose 또는 별도 scenario로 유지한다.

## Milestones, Gates And Criticality

사람이나 외부 절차의 승인 시점이 schedule constraint면 milestone로 구분할 수 있다. 실제 승인 없이 gate 통과로 표시하지 않는다.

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

Mermaid milestone 위치는 start와 duration으로 계산된다. **정확한 한 시점을 뜻하는 milestone은 `0d`를 사용**해 duration에 따른 marker 이동을 막는다.

`crit`는 Mermaid가 계산한 critical path가 아니다. Source schedule이나 명시적 planning decision이 criticality를 뒷받침할 때만 annotation으로 사용한다.

## Viewport And Density

Gantt의 proportional time axis는 핵심 정보다. Portrait viewport에 맞추려 duration, overlap 또는 absolute placement를 바꾸지 않는다.

- 넓은 schedule은 무리한 축소나 `compact` mode 적용 전 phase별 overview/detail split을 검토한다.
- split 후에도 같은 task의 ID, date, duration과 predecessor semantics를 일치시킨다.
- `vert` marker는 소수의 공통 deadline·checkpoint에만 사용한다. 인접 marker와 긴 label은 실제 render에서 overlap을 확인한다.
- title, section과 task label이 time axis보다 폭을 많이 차지하면 wording을 줄이거나 detail을 companion prose/table로 옮긴다.

## Renderer-Sensitive Review

Gantt syntax validity와 **schedule integrity**를 따로 검증한다. Parser 통과만으로 rendered schedule이 올바르다고 판정하지 않는다.

1. 모든 task ID가 유일하고 모든 `after`/`until` reference가 실제 task에 resolve되는가.
2. implicit previous-task start는 실제 schedule relation일 때만 남겼는가.
3. dependency graph에 source 근거 없는 edge나 cycle이 생기지 않았는가.
4. explicit date precision과 `dateFormat`이 일치하고 source보다 정밀한 시간을 만들지 않았는가.
5. duration, explicit end와 working calendar 중 무엇이 기준인지 보존했는가.
6. tentative/estimated 값이 committed 또는 observed schedule처럼 보이지 않는가.
7. `excludes` 등 calendar rule 적용 후 computed end와 downstream start가 source schedule과 맞는가.
8. `done`·`active`·`crit`와 milestone/gate가 source snapshot 또는 planning decision을 반영하는가.
9. task metadata의 field count와 omission이 의도한 form과 일치하고 불필요한 comma가 없는가.
10. date-time, calendar boundary, dense `vert`, compact layout 등 renderer-sensitive한 조합을 실제 target에서 읽을 수 있는가.

문제를 styling으로 숨기거나 날짜를 임의 이동하지 않는다. 먼저 schedule facts, reference ID, calendar assumption과 representation choice를 고친다.

## Portable Fallback

Target renderer가 필요한 Gantt semantics를 안정적으로 지원하지 않으면 **task ID, task, start, end/duration, predecessor, status와 calendar assumption**을 보존하는 table로 전환한다. Dependency topology가 핵심이면 Flowchart를 함께 사용한다. Duration과 overlap이 핵심 정보면 Timeline으로 단순 변환하지 않는다.
