# Git Graph

> `gitGraph` syntax와 version-specific feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

branch point, commit ancestry, merge-commit, Git tag 등 **Git-style history topology**가 핵심이면 `gitGraph`를 사용한다. Mermaid `gitGraph`는 실제 repository history를 import하지 않고 declaration 순서대로 synthetic history를 만드는 제한된 DSL이다.

실제 history 정확성이 핵심이면 authoritative Git data부터 확인하고 `gitGraph`로 표현 가능한 source-backed excerpt만 diagram으로 옮긴다. Fast-forward, squash, rebase 등 integration method 자체가 질문이면 generic `merge`로 치환하지 않는다.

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

두 branch가 실제 diverge한 뒤 **merge commit을 만드는 history**를 표현한다. `merge feature`를 단순히 “feature가 main에 들어감” 뜻으로 사용하지 않는다.

## Stable Identity

Mermaid는 custom `id` 없는 commit에 generated ID를 부여한다. 문서에서 commit을 재참조하거나 안정적 label이 필요하면 explicit ID를 사용한다.

- Custom commit ID는 diagram 내 유일하게 유지한다.
- 실제 SHA를 알고 identity가 핵심일 때만 SHA처럼 보이는 값을 사용한다. Conceptual strategy에는 `base`, `verify`, `release` 등 역할을 드러내는 synthetic ID가 적합하다.
- Root/default branch 이름도 source fact다. 실제 branch가 `master`, `develop` 등이면 target이 지원하는 `mainBranchName` config나 다른 표현으로 보존한다. 기본 `main`으로 바꾸지 않는다.
- `tag`는 source가 실제 또는 명시적으로 계획된 Git tag를 가리킬 때만 붙인다. 일반 release marker나 강조를 tag처럼 만들지 않는다.
- Custom ID를 human-readable copy로 중복 사용하지 않는다. Identity/reference와 설명 text를 분리한다.

## Branch Points And Declaration Order

`branch name`은 **현재 HEAD에서 branch를 만들고 그 branch로 전환**한다. Branch declaration 위치가 branch point를 결정한다.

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

`hotfix`와 `feature` 모두 `base`에서 갈라진다. `checkout main`으로 source branch HEAD에 돌아온 뒤 두 번째 branch를 만들었기 때문이다.

- Declaration order를 단순 source-code formatting으로 보지 않는다. `commit`, `branch`, `checkout`, `merge` 순서가 synthetic history를 만든다.
- `order`는 branch lane의 **display order**다. Branch priority, creation order, merge precedence, ownership을 뜻하지 않는다.
- `gitGraph`는 임의의 과거 commit으로 reset해 branch를 만드는 full Git history editor가 아니다. 현재 command model로 정확한 historical branch point를 보존할 수 없으면 history를 억지로 재구성하지 않는다.
- Branch lane이 끝까지 보여도 현재 ref 존재를 증명하지 않는다. Branch deletion이나 현재 ref inventory가 핵심이면 authoritative Git data나 table을 사용한다.

## Merge Semantics

Mermaid `merge`는 source branch head와 current branch head를 parent로 둔 **새 merge commit**을 만든다. 실제 Git의 모든 integration mode를 대표하지 않는다.

- 실제 또는 의도된 history가 merge commit을 만들 때만 `merge`로 ancestry를 표현한다.
- Fast-forward는 merge commit 없이 branch pointer만 이동할 수 있다. 이때 Mermaid `merge`로 그리면 없는 commit을 추가하게 된다.
- Squash merge와 rebase는 원래 branch ancestry를 merge commit 형태로 남기지 않는다. 이런 integration policy는 Flowchart나 policy table이 더 직접적일 수 있다.
- Mermaid `merge` 하나는 parent 둘인 merge commit을 모델링한다. 복잡한 multi-parent history나 conflict-resolution topology가 핵심이면 다른 representation을 사용한다.
- Merge commit의 `tag`나 custom ID는 해당 commit 자체에 대한 source-backed fact여야 한다.

## Cherry-Pick Is Not Ancestry

일반적인 recorded cherry-pick은 기존 commit의 change를 현재 branch에 재적용해 새 commit을 기록한다. Source commit을 새 commit의 **추가 parent**로 연결하지 않는다. Git은 `--ff`, `-n` 등 option에 따라 동작이 달라지므로 Mermaid `cherry-pick`을 Git command 전체의 정확한 모델로 보지 않는다.

Mermaid `cherry-pick`은 자체 모델로 source commit을 시각적으로 연결한다. Connector를 **실제 Git ancestry나 merge relationship으로 해석하지 않는다**. Cherry-pick operation 자체를 설명할 때는 source와 target을 prose/table에 함께 명시한다. Ancestry 정확성이 핵심이면 `gitGraph`의 visual connector에 의존하지 않는다.

Merge commit을 cherry-pick하는 Mermaid syntax는 parent 선택도 요구하므로 target-version 문법을 특히 확인한다.

## Temporal Order And Parallel Layout

Mermaid는 command insertion order를 commit sequence로 기록한다. 실제 Git commit timestamp로 정렬하지 않는다.

기본 layout은 이 sequence를 branch 사이의 temporal ordering처럼 보이게 만들 수 있다. Source가 inter-branch 선후를 확정하지 않았다면 target이 지원하는 경우 `parallelCommits: true`를 **presentation option**으로 검토할 수 있다.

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

`parallelCommits: true`는 commit 동시 생성의 evidence가 아니다. Topological spacing만 조정하며 source에 없는 concurrency를 주장하지 않는다.

## Presentation And Viewport

Orientation, branch `order`, label rotation, visual commit type은 presentation layer다.

- `TB`는 branch가 적고 commit sequence가 길 때 portrait reading surface에 유리할 수 있다. Branch가 많아 가로폭이 커지면 `LR`이나 overview/detail split을 재검토한다.
- Orientation을 실제 chronology direction, branch importance, upstream/downstream precedence로 해석하지 않는다.
- `HIGHLIGHT`와 `REVERSE`는 visual commit type이다. `REVERSE`를 `git revert` operation으로 해석하지 않는다. Strong emphasis는 source-backed 또는 명시적으로 설명한 editorial focus에만 사용한다.
- Commit label을 숨기거나 축약해 branch topology만 남길 수 있지만 identity가 핵심이면 readability를 위해 버리지 않는다.
- 많은 commit을 실제 history에서 그대로 복사하기보다 질문에 필요한 branch point, merge commit, Git tag와 source-backed intermediate commit만 남긴다.

## Renderer-Sensitive Review

`gitGraph`는 syntax validity와 **history fidelity**를 별도 검증한다.

1. `commit`, `branch`, `checkout`, `merge` declaration 순서가 의도한 parent/branch history를 만드는가.
2. Root branch 이름과 custom commit ID가 source와 맞고 ID가 유일하며 synthetic ID와 실제 SHA가 구별되는가.
3. 각 branch가 source에 명시된 commit에서 갈라지는가.
4. 모든 `merge`가 실제 또는 의도된 **merge commit**을 뜻하며 fast-forward, squash, rebase를 잘못 대체하지 않는가.
5. Tag와 highlighted commit이 source fact 또는 설명된 editorial emphasis와 일치하는가.
6. `order`, orientation, `parallelCommits`, lane position을 chronology, priority, ownership, concurrency evidence로 취급하지 않았는가.
7. Cherry-pick connector를 Git parent relationship으로 오해하게 만들지 않았는가.
8. Branch lane을 현재 ref 존재나 deletion state로 오해하게 만들지 않았는가.
9. 실제 repository history 요약 시 commit 생략으로 branch point, parent, merge mode, tag identity가 달라지지 않았는가.
10. Dense branch/commit label, orientation, target-specific config를 실제 target에서 읽을 수 있는가.

문제를 lane order나 highlight로 숨기지 않는다. History facts와 representation choice부터 고친다.

## Portable Fallback

Target renderer가 `gitGraph`를 안정적으로 지원하지 않거나 필요한 Git semantics를 표현하지 못하면 **branch, source point, integration method, resulting commit/tag**를 보존하는 table이나 Flowchart로 전환한다. 실제 history가 핵심이면 authoritative Git history excerpt를 우선한다. Visual simplification을 위해 없는 merge commit이나 ancestry를 만들지 않는다.
