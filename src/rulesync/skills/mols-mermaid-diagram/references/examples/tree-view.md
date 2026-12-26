# TreeView

> `treeView-beta` syntax와 version별 feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

경로·파일 구조처럼 **원문의 실제 계층**을 간결하게 보려면 TreeView를 쓴다. 연결선은 포함 관계다. 의존성·실행 순서·소유권·절차 전이로 해석하지 않는다.

개념 분류·분해는 Mindmap을, import/call/generation 등 트리를 가로지르는 관계는 Flowchart나 관계표를 우선 검토한다.

## Basic: Literal Hierarchy

```mermaid
treeView-beta
    src/
        ingestion/
            api.py
            files.py
        quality/
            contracts.py
    tests/
        integration/
    pyproject.toml
```

renderer는 입력 위에 가상 루트 `/`를 둘 수 있다. `/`로 파일 시스템·저장소 루트나 도메인 소유자를 단정하지 않는다.

## Scope And Completeness

전체 트리와 경로 발췌를 혼동하면 숨은 형제·상위 경로가 없다고 오해할 수 있다.

- 해석에 필요하면 본문에 전체인지 발췌인지 밝힌다.
- 발췌만 보고 “다른 파일이 없다”, “이 directory에는 이 child만 있다”고 단정하지 않는다.
- 생략을 나타내려고 원문에 없는 `...`, `others/` 같은 노드를 넣지 않는다. 필요하면 그림 밖에 생략 범위를 밝힌다.
- 여러 최상위 항목은 가상 루트 아래 forest로 나타낼 수 있다. 가상 루트를 실제 공통 부모로 간주하지 않는다.
- `/` 때문에 일부 경로가 실제 루트로 보이면 대상의 루트 처리 방식을 확인한다. 여전히 모호하면 plain tree, outline, 표를 우선한다.

## File And Directory Identity

끝의 `/`는 디렉터리 표식이다. 굵게 보이거나 폴더를 흉내 내려고 쓰지 않는다.

- 실제 디렉터리 끝에만 `/`를 붙인다.
- 파서가 허용해도 파일 아래에 자식을 두지 않는다. 포함 관계에는 원문의 directory/container 근거가 필요하다.
- 같은 파일명도 경로가 다르면 별개다. 이름만 보고 합치지 않는다.
- 개념 계층에 폴더 모양을 내려고 `/`를 붙이지 않는다. Mindmap이나 outline이 더 적합할 수 있다.

## Structural Input Is Semantic

들여쓰기와 box-drawing 분기 위치는 계층을 정하므로 단순 서식으로 보지 않는다.

깊이별 들여쓰기를 통일한다.

```mermaid
treeView-beta
    docs/
        architecture/
            overview.md
        operations/
            runbook.md
```

원래 모양이 읽기 좋으면 box-drawing을 쓴다.

```mermaid
treeView-beta
docs/
├── architecture/
│   └── overview.md
└── operations/
    └── runbook.md
```

- 자식 계층은 들여쓰기나 box-drawing으로 통일한다. 후자는 루트·최상위 줄에 접두사가 없어도 된다.
- 분기 열이 깊이 계산에 쓰일 수 있으므로 미관상 분기 문자를 옮기지 않는다.
- box-drawing에서 일부 자식만 일반 들여쓰기로 바꾸지 않는다.
- 들여쓰기·분기 열 수정 전 부모가 바뀌는지 확인한다.
- 두 형식으로 같은 트리를 그릴 때는 모양만 보지 않고 label·노드 유형·부모·자식을 대조한다.

## Source-Backed Annotations

`##` 설명, highlight, icon은 보조용이다. 원문의 용도·생성 상태·운영 메모를 요약할 수 있다. 새 관계는 만들지 않는다.

예제는 주석도 원문에 근거한다고 가정한다.

```mermaid
treeView-beta
├── src/ ## application source
│   ├── ingestion/ ## source adapters
│   │   ├── api.py
│   │   └── files.py
│   ├── quality/ :::highlight ## validation code
│   │   ├── contracts.py
│   │   └── reconciliation.py
│   └── publishing/ ## output adapters
├── tests/
│   └── integration/ ## integration tests
├── generated/ ## generated output; do not edit manually
│   └── schema.json
└── pyproject.toml ## project/tool configuration
```

- `:::highlight`는 해당 행만 강조한다. subtree 경계, 소유 범위, 보안 영역, critical path를 만들지 않는다.
- `##`에는 원문 사실만 쓴다. 이름만으로 용도·소유자·생성 여부를 추론하지 않는다.
- 책임 범위나 정책 경계가 핵심이면 설명·강조 외에 표나 적합한 그림에 명시한다.
- `uses X`, `generated from Y`라고 써도 연결선은 생기지 않는다. 관계가 핵심이면 Flowchart나 표로 나타낸다.
- 외부 icon pack·mapping은 호스트가 지원·등록할 때만 쓴다. icon 없이도 파일·디렉터리와 계층을 구분해야 한다.
- 색상·아이콘·강조만으로 소유권·위험·상태를 나타내지 않는다.

## Order Is Not Dependency

선언된 순회 순서로 행이 배치돼도 의존성이나 실행 순서를 뜻하지 않는다.

- 필요하면 원래 목록 순서를 유지한다. 행 위치로 우선순위·시간·import·런타임 호출 순서를 추론하지 않는다.
- 계층이 같고 원문이 순서를 지정하지 않았으면 형제 순서를 바꿀 수 있다.
- 의존성·backlink·분기 간 관계가 핵심이면 TreeView 연결선으로 흉내 내지 않는다.

## Viewport And Density

들여쓰기가 깊을수록 폭이 커진다. `##` 설명은 길거나 깊은 label 뒤 공통 열에 놓여 폭이 더 커질 수 있다.

- [Mermaid Diagram Reference](../mermaid-diagrams.md)의 계층 가독성 기준에 이르면 subtree 분할을 재검토한다.
- 긴 설명을 반복하지 않는다. label에는 경로를, 본문·표에는 용도와 정책을 담는다.
- 폭을 줄이려고 중간 디렉터리를 빼거나 부모를 바꾸지 않는다.
- 전체가 너무 크면 원문의 subtree나 질문별 경로로 나눈다. 발췌임을 밝힌다.
- 과밀하면 아이콘·강조를 늘리지 말고 범위·label·주석부터 줄인다.

## Renderer-Sensitive Review

문법과 실제 계층 보존을 따로 검증한다.

1. 개념 분류와 경로형 계층의 구분
2. 가상 `/`와 실제 루트·공통 소유자의 구분
3. 전체와 발췌의 범위
4. 모든 포함 관계의 원문 근거와 파일·디렉터리 유형별 끝 `/` 일치
5. 파일 아래 자식처럼 파싱돼도 원문과 모순되는 구조
6. 들여쓰기 또는 분기 열만으로 깊이 식별 가능
7. 형식 혼용이나 renderer 보정 없이 부모 식별 가능
8. 행 순서를 의존성·시간·우선순위·실행 순서로 오해할 여지
9. 강조·설명·아이콘이 암시하는 과도한 경계·소유권·상태
10. 길거나 깊은 label과 설명 열 때문에 가로 축소가 필요할 때 범위·분할 우선 검토
11. 실제 대상의 베타 문법·주석·아이콘 연동·루트 처리 결과

경로·유형·포함 관계를 꾸며내지 않는다. 원문 범위와 표현부터 고친다.

## Portable Fallback

TreeView 지원이 불안정하면 **경로, 파일·디렉터리 식별, 부모·자식, 필수 주석**을 plain-text box tree, 들여쓴 outline, 표로 보존한다. 의존성·교차 연결이 핵심이면 Flowchart 등으로 직접 나타낸다.
