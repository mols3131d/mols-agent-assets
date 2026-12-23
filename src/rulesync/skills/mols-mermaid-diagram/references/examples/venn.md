# Venn Diagram

> `venn-beta`는 비교적 새 syntax다. 현재 문법, layout, target 지원은 Mermaid 공식 문서와 실제 renderer에서 확인한다.

여러 **set의 membership overlap**이 핵심이면 Venn diagram을 사용한다. Exact taxonomy, process, dependency, 정밀 수치 비교가 핵심이면 다른 representation을 사용한다.

Mermaid DSL의 `union` keyword는 **set-theoretic union(A ∪ B)이 아니라 두 개 이상 set의 overlap/intersection region**을 선언한다. 문서와 review에서 이 차이를 명확히 유지한다.

## Basic: Two Sets And Overlap

```mermaid
venn-beta
    title "Data roles"
    set Engineering["Data Engineering"]
    set Analytics["Analytics"]
    union Engineering,Analytics["Analytics Engineering"]
```

`Analytics Engineering`은 `Engineering ∩ Analytics`의 overlap label로 읽는다. 두 set의 전체 합집합을 뜻하지 않는다.

## Set Identity And Membership

Set identifier는 diagram 내 stable identity다.

- 각 source set에 unique identifier를 사용한다. 같은 identifier를 다른 label/size로 재선언해 별개 set처럼 보이게 하지 않는다.
- `union` identifier는 먼저 선언된 set을 참조한다.
- Display label과 identifier를 구분하고 rename 시 모든 intersection reference가 같은 set을 가리키는지 확인한다.
- Source에서 item의 set 소속이 불명확하면 보기 좋은 overlap을 위해 membership을 추론하지 않는다.
- Exact subset/superset containment가 핵심이고 overlap보다 hierarchy가 중요하면 Class/Mindmap/table 등 직접적 표현을 사용한다.

## Qualitative Versus Quantitative Geometry

Size 생략 시에도 renderer는 layout에 default size를 사용한다. **숫자 없이도 circle area에 의미가 있을 수 있지만, geometry를 source-backed magnitude로 읽지 않는다.**

- Qualitative diagram에서 circle area와 overlap 면적을 정확한 population ratio로 설명하지 않는다.
- `:N` size 사용 시 source에서 N의 집계 대상과 동일 population/time basis 여부가 명확해야 한다.
- Set size와 intersection size가 실제 count면 `intersection ≤ each contributing set` 같은 기본 consistency를 먼저 검증한다.
- Size가 estimate, normalized weight, illustrative weight면 count처럼 표현하지 않는다.
- Exact comparison, percentage, confidence interval, trend가 핵심이면 Venn geometry 대신 source table/chart를 사용한다.

## Advanced: Source-Backed Intersection Sizes

아래 예제는 모든 size가 동일 population과 snapshot의 count라고 가정한다.

```mermaid
venn-beta
    title "Reliable data product"
    set Correct["Correct"]:24
    set Timely["Timely"]:20
    set Observable["Observable"]:18
    union Correct,Timely["Correct & Timely"]:10
    union Correct,Observable["Correct & Observable"]:9
    union Timely,Observable["Timely & Observable"]:8
    union Correct,Timely,Observable["Trusted"]:6
```

Triple intersection `6`은 각 pairwise intersection과 parent set보다 클 수 없다. Diagram 작성 전 source data에서 이런 set arithmetic을 검증한다.

## Higher-Arity Layout Needs Caution

세 개 이상 set의 overlap을 그릴 때 renderer는 layout을 위해 **source에 없는 pairwise subset data를 내부 보충할 수 있다.** 이 synthetic data는 geometry 계산용이며 domain fact가 아니다.

- Triple overlap만 선언한 경우 화면의 모든 pairwise overlap 면적을 실제 pairwise count로 읽지 않는다.
- Pairwise magnitude가 중요하면 source-backed pairwise intersection을 명시하거나 matrix/table을 사용한다.
- Higher-arity geometry가 source relation을 안정적으로 전달하는지 actual target render로 확인한다.
- Set이 많아 declared overlap이 누락되거나 의도치 않은 overlap이 보이면 layout tuning으로 사실성을 주장하지 않는다. Intersection matrix, UpSet-style analysis 도구, table 등 더 적절한 representation을 검토한다.

## Text Nodes And Styling

`text` node와 `style`은 overlap semantics를 보조하는 presentation layer다.

- Indented text는 최근 set/overlap region에 annotation을 배치하며 membership count를 추가하지 않는다.
- Text 위치를 region의 정확한 centroid, rank, importance로 해석하지 않는다.
- Text node가 많거나 region이 작으면 target renderer에서 위치가 불안정할 수 있어 핵심 label만 남긴다.
- Color/style만으로 set membership, risk, priority를 새로 만들지 않는다.

## Viewport And Density

Set과 intersection이 늘수록 Venn geometry가 빠르게 복잡해진다.

- 주요 overlap만 남긴 excerpt를 전체 set relationship의 완전한 표현이라 주장하지 않는다.
- 많은 set을 작은 viewport에 욱여넣으려고 circle을 축소하지 않는다.
- 관계를 삭제하는 대신 질문을 좁혀 set group을 나누거나 intersection matrix/table로 전환한다.

## Renderer-Sensitive Review

Venn Diagram은 syntax validity와 **set-membership fidelity**를 따로 검증한다.

1. Mermaid `union`을 실제 set union 대신 overlap/intersection으로 사용했는가.
2. Set identifier가 unique하고 모든 intersection이 의도한 declared set을 참조하는가.
3. 모든 set membership과 declared intersection이 source-backed인가.
4. Size 사용 시 population/unit/time basis가 동일하고 set arithmetic에 모순이 없는가.
5. Size 생략 시 geometry가 실제 magnitude처럼 읽히지 않는가.
6. Higher-arity union의 synthetic pairwise layout area를 source data로 오해하지 않았는가.
7. Text node나 style이 membership·priority·magnitude를 대신하지 않는가.
8. Diagram subset을 complete overlap inventory처럼 표현하지 않았는가.
9. Set/overlap이 많아도 actual renderer가 declared relationship을 안정적으로 보여주는가.
10. Exact quantitative comparison이 필요한데 Venn area만으로 수치를 전달하지 않는가.

문제가 있으면 circle geometry로 의미를 맞추지 않는다. Source membership과 quantitative basis를 먼저 고치거나 더 적절한 representation으로 전환한다.

## Portable Fallback

Target renderer가 Venn을 안정적으로 지원하지 않으면 **set identity, membership/intersection, size와 population basis**를 보존하는 membership/intersection table로 전환한다. Exact quantitative comparison이 핵심이면 chart 또는 dedicated set-analysis 도구를 사용한다.
