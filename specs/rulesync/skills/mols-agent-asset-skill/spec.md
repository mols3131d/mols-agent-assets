# Mols Agent Asset Skill Spec

`src/rulesync/skills/mols-agent-asset-skill/` 고유의 패키지 구조, 점진적 로딩 모델, 설계 제약과 진화 기준을 정의한다. 요구사항은 [prd.md](prd.md), 패밀리 공통 구조와 제약은 [mols-agent-asset](../mols-agent-asset/spec.md), 실행 절차는 해당 Skill 정의가 정본이다.

## Architecture and Boundaries

### Package Structure

`SKILL.md`는 진입 게이트와 핵심 Skill 판단만 소유하고, 조건부 세부 판단은 3개 레퍼런스로 분리한다.

```mermaid
flowchart LR
    entry["SKILL.md"]

    subgraph refs["레퍼런스"]
        act["선택·로딩"]
        pack["패키지·변형"]
        tune["튜닝·리뷰"]
    end

    shared["공통 기반"]

    entry --> act
    entry --> pack
    entry --> tune
    entry -.->|참조| shared
```

- 선택·로딩 (`references/activation-and-context.md`): 활성화 경계, 점진적 로딩, 컨텍스트 잡음 진단
- 패키지·변형 (`references/packaging-and-variants.md`): 패키지 완결성, 스크립트, 옵션·변형, 소비자 이식성
- 튜닝·리뷰 (`references/tuning-and-review.md`): 저장소·런타임 튜닝, 단순화, Skill 품질 리뷰

### Target Skill Progressive Loading

이 Skill이 설계·리뷰하는 대상 Skill은 메타데이터, 진입점, 조건부 자산의 3단계로 맥락을 점진적으로 좁힌다.

```mermaid
sequenceDiagram
    participant R as 호출자
    participant M as 메타
    participant E as 진입점
    participant C as 세부

    R->>M: 의도 확인
    M-->>R: 후보 결정
    R->>E: 핵심 로드
    E-->>R: 경로 좁힘
    opt 세부 필요
        E->>C: 참조·실행
        C-->>R: 근거 반환
    end
```

- 메타(`description`): 본문 로드 전에 작업 의도와 비대상 경계로 후보 결정
- 진입점(`SKILL.md`): 매 활성화에 필요한 핵심 판단과 조건부 경로 안내
- 세부(`references`·`scripts`): 조건부 판단이나 반복 결정 작업이 필요할 때만 로드·실행

### Variant and Owner Decision

저장소·런타임별 차이가 생겼을 때 전체 복제를 피하고 가장 작은 소유 단위를 고른다.

```mermaid
flowchart TB
    start(["차이 식별"]) --> q1{"기존 책임?"}
    q1 -->|예| edit(["기존 수정"])
    q1 -->|아니오| q2{"작은 차이?"}
    q2 -->|예| delta(["로컬·옵션"])
    q2 -->|아니오| q3{"독립 가치?"}
    q3 -->|예| fork(["별도 분리"])
    q3 -->|아니오| hold(["분리 보류"])
```

- 기존 책임이면 직접 수정, 공통 핵심을 유지할 수 있으면 로컬 차이·옵션, 독립 선택·로딩·재사용·소유권 가치가 있을 때만 별도 분리한다.

## Design Constraints

1. **진입점 Fit Gate 적용**: 설계·리뷰 착수 시 `mols-agent-asset`의 Fit Gate로 Rule·Subagent 영역과 상시 안전 경계를 먼저 걸러낸다.
2. **지원 파일 오인 방지**: 레퍼런스·예시·템플릿 안에 호스트가 별도 Skill 진입점으로 오인할 파일을 두지 않는다.
3. **옵션과 소유권 경계**: 옵션마다 별도 권한·기능·소유자가 갈라지면 단일 파라미터화 Skill로 묶지 않고, 옵션을 둘 때는 `omitted`·`default`·`auto`·명시값 해석을 구분한다.

## Change Rules

- 내부 레퍼런스 추가는 기존 3개 레퍼런스와 로딩 시점이 독립적이고 매 활성화마다 읽을 필요가 없을 때만 허용한다.
