# Venn Diagram

> `venn-beta`는 비교적 새 syntax다. 현재 문법, layout, target 지원은 Mermaid 공식 문서와 실제 renderer에서 확인한다.

**집합 간 겹침**은 Venn으로 보여준다. 정확한 분류·절차·의존성·정밀 비교에는 다른 표현을 쓴다.

Mermaid DSL의 `union`은 **두 집합 이상의 교집합**을 선언한다. 문서·검토에서 합집합(A ∪ B)과 구분한다.

## Basic: Two Sets And Overlap

```mermaid
venn-beta
    title "Data roles"
    set Engineering["Data Engineering"]
    set Analytics["Analytics"]
    union Engineering,Analytics["Analytics Engineering"]
```

`Analytics Engineering`은 합집합이 아닌 `Engineering ∩ Analytics`의 레이블이다.

## Set Identity And Membership

집합 ID는 고정한다.

- 집합마다 고유 ID를 쓴다. 레이블·크기만 바꿔 같은 ID를 다른 집합처럼 재선언하지 않는다.
- `union`은 이미 선언한 집합을 참조한다.
- 레이블과 ID를 구분한다. 이름 변경 후 교집합 참조 대상이 그대로인지 확인한다.
- 원문이 불명확하면 소속을 임의로 추정하지 않는다.
- 겹침보다 정확한 포함 계층이 핵심이면 Class/Mindmap이나 표를 쓴다.

## Qualitative Versus Quantitative Geometry

크기를 생략하면 기본값을 쓴다. **숫자 없이도 면적에 의미가 있을 수 있지만 원문의 수량으로 읽지 않는다.**

- 정성적 그림의 원·겹침 면적을 정확한 모집단 비율로 보지 않는다.
- `:N`은 원문에 N의 집계 대상과 모집단·시점 일치 여부가 명확할 때만 쓴다.
- 실제 개수면 `intersection ≤ each contributing set` 등 일관성을 먼저 검증한다.
- 추정치·정규화 가중치·예시 가중치를 실제 개수처럼 표시하지 않는다.
- 정밀 비교·백분율·신뢰구간·추세에는 원자료 표·차트를 쓴다.

## Advanced: Source-Backed Intersection Sizes

모든 값이 같은 모집단·시점에서 집계한 개수라고 가정한다.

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

세 집합의 교집합 `6`은 각 집합과 각 쌍의 교집합 크기를 넘지 못한다. 작성 전 원자료에서 검산한다.

## Higher-Arity Layout Needs Caution

세 집합 이상이 겹치면 렌더러가 **원문에 없는 쌍별 부분집합 데이터를 보충할 수 있다.** 배치 계산용일 뿐이다.

- 세 집합의 교집합만 선언했다면 쌍별 면적을 실제 개수로 읽지 않는다.
- 쌍별 크기가 중요하면 원문의 쌍별 교집합을 명시하거나 행렬·표를 쓴다.
- 다중 겹침이 원문 관계를 안정적으로 보여주는지 대상 출력에서 확인한다.
- 집합이 많아 겹침이 빠지거나 잘못 보이면 배치 조정만으로 정확성을 주장하지 않는다. 교집합 행렬·UpSet 분석 도구·표 등을 검토한다.

## Text Nodes And Styling

`text` 노드와 `style`은 겹침 표시를 돕는다.

- 들여쓴 글은 직전 집합·겹침의 주석이다. 원소 수는 늘지 않는다.
- 글 위치는 정확한 무게중심·순위·중요도를 뜻하지 않는다.
- 글 노드가 많거나 영역이 작으면 위치가 불안정할 수 있어 핵심 레이블만 남긴다.
- 색·스타일만으로 소속·위험·우선순위를 부여하지 않는다.

## Viewport And Density

집합·겹침이 늘면 배치가 급격히 복잡해진다.

- 주요 겹침만 뽑아 전체 관계로 제시하지 않는다.
- 작은 화면에 많은 집합을 넣으려고 원을 줄이지 않는다.
- 관계를 빼지 말고 질문을 좁혀 그룹별로 나누거나 교집합 행렬·표를 쓴다.

## Renderer-Sensitive Review

문법과 **소속의 정확성**을 따로 검증한다.

1. `union`의 교집합·합집합 혼동 여부
2. ID 고유성과 교집합별 선언 참조 정확성
3. 소속·선언한 교집합의 원문 근거
4. 크기 표시 시 모집단·단위·시점 일치와 집합 연산의 일관성
5. 기본 면적을 실제 수량으로 오인할 여지
6. 다중 겹침의 쌍별 보충값과 원자료 혼동 여부
7. 글·스타일로 소속·우선순위·수량을 대신할 위험
8. 일부 겹침을 전체로 오인할 여지
9. 집합·겹침이 많을 때 실제 출력의 관계 보존 여부
10. 정밀 비교에 면적만 쓸 위험

원 모양으로 의미를 맞추지 않는다. 먼저 소속·수치 근거를 바로잡거나 표현을 바꾼다.

## Portable Fallback

Venn 지원이 불안정하면 **집합 ID·소속·교집합·크기·모집단 기준**을 담은 표를 쓴다. 정밀 비교에는 차트나 집합 분석 전용 도구를 쓴다.
