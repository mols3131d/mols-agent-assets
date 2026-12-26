# Git Graph

> `gitGraph` syntax와 version-specific feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

분기점, commit ancestry, merge commit, Git tag 등 **Git 이력 구조**가 핵심이면 `gitGraph`를 쓴다. `gitGraph`는 실제 이력을 가져오지 않고 선언 순서로 이력을 만드는 제한된 DSL이다.

실제 이력이 중요하면 원본 Git 데이터부터 확인한다. `gitGraph`로 표현 가능한 부분만 옮긴다. fast-forward, squash, rebase 등 통합 방식이 핵심이면 `merge`로 대체하지 않는다.

## Basic: Source-Backed Merge-Commit History

```mermaid
gitGraph TB:
    commit id: "base"
    branch feature
    commit id: "implement"
    commit id: "verify"
    checkout main
    commit id: "main-fix"
    merge feature id: "merge-feature"
    commit id: "release" tag: "v1.1"
```

두 branch가 갈라진 뒤 **merge commit을 만든 이력**이다. `merge feature`를 단순히 “feature가 main에 들어감”이라는 뜻으로 쓰지 않는다.

## Stable Identity

Mermaid는 `id`가 없는 commit에 ID를 부여한다. 재참조하거나 고정 레이블이 필요하면 ID를 명시한다.

- 지정한 commit ID는 다이어그램 내에서 고유해야 한다.
- 실제 SHA를 알고 식별이 핵심일 때만 SHA처럼 보이는 값을 쓴다. 전략 설명에는 `base`, `verify`, `release` 등 역할별 예시 ID가 적합하다.
- root/default branch가 `master`, `develop` 등이면 지원 환경의 `mainBranchName` 설정이나 다른 표기로 원본 이름을 유지한다. 기본값 `main`으로 바꾸지 않는다.
- 원문이 실제 Git tag나 명시적으로 계획한 Git tag를 가리킬 때만 `tag`를 붙인다. 일반 릴리스나 강조 표식으로 쓰지 않는다.
- ID는 식별·참조에 쓴다. 설명과 구분한다.

## Branch Points And Declaration Order

`branch name`은 **현재 HEAD에서 branch를 만들고 그 branch로 전환**한다. 선언 위치가 분기점이다.

```mermaid
gitGraph TB:
    commit id: "base"
    branch hotfix order: 2
    commit id: "hotfix-work"
    checkout main
    branch feature order: 1
    commit id: "feature-work"
    checkout main
    commit id: "main-work"
```

`hotfix`와 `feature`는 모두 `base`에서 갈라진다. `checkout main`으로 원래 branch HEAD에 돌아온 뒤 두 번째 branch를 만들었기 때문이다.

- `commit`, `branch`, `checkout`, `merge` 선언 순서가 이력을 정한다. 순서 변경을 단순 서식 변경으로 보지 않는다.
- `order`는 **lane 표시 순서**다. branch 우선순위·생성 순서·merge 선후·소유권과 무관하다.
- `gitGraph`는 임의의 과거 commit으로 reset해 분기하는 도구가 아니다. 분기점을 보존할 수 없으면 이력을 억지로 재구성하지 않는다.
- lane이 끝까지 보여도 현재 ref가 있다고 단정하지 않는다. branch 삭제나 현재 ref 목록이 핵심이면 원본 Git 데이터나 표를 쓴다.

## Merge Semantics

Mermaid `merge`는 source branch와 현재 branch의 head를 부모로 삼아 **새 merge commit**을 만든다. 모든 Git 통합 방식을 대표하지 않는다.

- 실제 이력이나 계획에 merge commit이 있을 때만 `merge`로 ancestry를 나타낸다.
- fast-forward로 branch 포인터만 이동한 경우 `merge`를 쓰면 없던 commit이 생긴다.
- squash merge와 rebase는 기존 branch ancestry를 merge commit으로 남기지 않는다. 이 정책은 Flowchart나 정책 표가 더 직접적일 수 있다.
- `merge`는 부모가 둘인 merge commit을 만든다. 복잡한 multi-parent 이력이나 conflict-resolution topology가 핵심이면 다른 표기를 쓴다.
- `tag`와 지정 ID는 해당 merge commit에 대한 원문 근거가 필요하다.

## Cherry-Pick Is Not Ancestry

일반적인 cherry-pick은 기존 변경을 현재 branch에 다시 적용해 새 commit을 기록한다. 원본 commit을 **추가 부모**로 연결하지 않는다. Git은 `--ff`, `-n` 등 옵션에 따라 동작이 달라 Mermaid `cherry-pick`으로 모든 동작을 설명할 수 없다.

Mermaid `cherry-pick`의 원본 연결선은 **Git ancestry나 merge 관계**를 뜻하지 않는다. 작업을 설명할 때는 글·표에 source와 target을 밝힌다. ancestry가 핵심이면 `gitGraph` 연결선에 의존하지 않는다.

merge commit을 cherry-pick하려면 Mermaid에서 부모 선택이 필요하다. 대상 버전 문법을 확인한다.

## Temporal Order And Parallel Layout

Mermaid는 Git commit timestamp가 아닌 명령 입력 순서로 commit을 기록한다.

기본 배치에서는 입력 순서가 branch 간 시간 순서처럼 보일 수 있다. 원문에 선후가 없고 렌더러가 지원하면 `parallelCommits: true`를 **표시 옵션**으로 검토할 수 있다.

```mermaid
---
config:
  gitGraph:
    parallelCommits: true
---
gitGraph TB:
    commit id: "base"
    branch api
    commit id: "api-change"
    checkout main
    branch ui
    commit id: "ui-change"
```

`parallelCommits: true`는 간격만 조정한다. 원문에 없는 동시성을 추론하지 않는다.

## Presentation And Viewport

방향·branch `order`·레이블 회전·commit 모양은 표시용이다.

- branch가 적고 commit이 많으면 `TB`가 세로 화면에 유리할 수 있다. branch가 많아 너무 넓으면 `LR`이나 개요·상세 분리를 재검토한다.
- 방향에서 시간 흐름·branch 중요도·upstream/downstream 선후를 추론하지 않는다.
- `HIGHLIGHT`와 `REVERSE`는 표시 유형이다. `REVERSE`를 `git revert`로 읽지 않는다. 강한 강조는 원문 근거나 명시한 편집 의도가 있을 때만 쓴다.
- 식별이 핵심이면 commit 레이블을 남긴다. 구조만 보여줄 때는 숨기거나 줄여도 된다.
- 질문에 필요한 분기점·merge commit·Git tag와 원문에 근거한 중간 commit만 남긴다.

## Renderer-Sensitive Review

`gitGraph`의 문법과 **이력의 정확성**을 따로 검증한다.

1. `commit`, `branch`, `checkout`, `merge` 선언 순서와 의도한 부모·분기 이력의 일치 여부
2. 원본과 root branch 이름·지정 ID 일치 여부, ID 유일성, 예시 ID와 실제 SHA 구분
3. 각 branch의 분기점과 원본 commit의 일치 여부
4. `merge`와 실제·예정 **merge commit**의 대응, fast-forward·squash·rebase 오인 여부
5. tag의 원문 근거와 강조한 commit의 원문·편집 근거
6. `order`·방향·`parallelCommits`·lane 위치를 시간순·우선순위·소유권·동시성으로 오해할 여지
7. cherry-pick 연결선과 Git 부모 관계의 구분
8. branch lane과 현재 ref 존재·삭제 상태의 구분
9. 실제 이력 요약 시 commit 생략 전후 분기점·부모·merge 방식·tag ID 유지 여부
10. 밀집한 branch·commit 레이블, 방향, 전용 설정의 실제 출력 가독성

lane 순서나 강조로 문제를 숨기지 않는다. 이력과 표기부터 바로잡는다.

## Portable Fallback

`gitGraph` 지원이 불안정하거나 필요한 Git 의미를 놓치면 **branch, 분기점, 통합 방식, 결과 commit/tag**를 표나 Flowchart에 남긴다. 실제 이력이 핵심이면 원본 Git 이력 발췌를 우선한다. 단순화하려고 없는 merge commit이나 ancestry를 만들지 않는다.
