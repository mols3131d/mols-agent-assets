# Mols Agent Asset Rule Spec

`src/rulesync/skills/mols-agent-asset-rule/` 고유의 패키지 구조, 4단계 중복 판별 모델, 정본·투영 경계, 설계 제약과 진화 기준을 정의한다. 요구사항은 [prd.md](prd.md), 패밀리 공통 구조와 제약은 [mols-agent-asset](../mols-agent-asset/spec.md), 실행 절차는 해당 Skill 정의가 정본이다.

## Architecture and Boundaries

### Package Structure

`SKILL.md`는 Fit Gate와 4단계 선행 판단을 소유하고, 범위·계층·중복 정리·튜닝 세부 기준은 3개 레퍼런스로 분리한다.

```mermaid
flowchart LR
    entry["SKILL.md"]

    subgraph refs["레퍼런스"]
        scope["범위·계층"]
        dedup["중복·예외"]
        tune["튜닝·리뷰"]
    end

    shared["공통 기반"]

    entry --> scope
    entry --> dedup
    entry --> tune
    entry -.->|참조| shared
```

- 범위·계층 (`references/scope-and-layering.md`): 구조 범위, 선택자, 상속, 우선순위, 원본·대상 분리
- 중복·예외 (`references/deduplication-and-refactor.md`): 4단계 중복 판별, 예외 보존, 투영 차이, 단순화
- 튜닝·리뷰 (`references/tuning-and-review.md`): 대상 Rule 모델 튜닝, Rule 품질 리뷰

### Four-Stage Deduplication Gate

겹치거나 반복되는 Rule은 적용 범위, 요구사항, 권한, 배치 4단계가 모두 해소되기 전에 이동하거나 통합하지 않는다.

```mermaid
flowchart TB
    start(["중복 후보"]) --> q1{"범위 확정?"}
    q1 -->|아니오| hold(["이동 보류"])
    q1 -->|예| q2{"동일 요구?"}
    q2 -->|예외| exc(["예외 보존"])
    q2 -->|동일| q3{"복수 정본?"}
    q3 -->|사본| src(["정본 수정"])
    q3 -->|복수| q4{"범위 보존?"}
    q4 -->|아니오| hold
    q4 -->|예| merge(["통합 실행"])
```

- 1. 범위 확정(Application) → 2. 동일 요구·예외 판별(Requirement) → 3. 편집 정본·파생 사본 확인(Authority) → 4. 범위 왜곡 없는 배치 확인(Placement)

### Canonical Source and Projection Ownership

편집 권한은 원본 정본에 고정하고, 파생·투영 사본은 직접 수정하지 않는다.

```mermaid
flowchart TB
    canon["편집 정본"]
    delta["로컬 차이"]
    proj["파생 사본"]
    merge{"계층 겹침?"}
    eff(["유효 규칙"])

    canon -->|투영| proj
    canon --> merge
    delta --> merge
    merge -->|우선순위| eff
    merge -->|기본 상속| eff
```

- 파생 사본은 직접 수정하지 않고 항상 편집 정본에서 수정한 뒤 투영하며, 우선순위·병합 규칙은 실제로 계층이 겹칠 때만 추가한다.

## Design Constraints

1. **4단계 선행 고정**: 적용 범위, 요구사항, 권한, 배치 4단계가 해소되기 전에는 어떤 Rule도 이동·병합·삭제하지 않는다.
2. **범위 비왜곡 원칙**: 중복을 없애기 위해 적용 범위를 임의로 넓히거나 좁히지 않으며, 물리적 반복만으로 권한 중복으로 단정하지 않는다.
3. **원본 우선 수정**: 생성·투영된 사본은 파생 산출물로 다루고, 변경은 항상 편집 정본에서 수행한다.
4. **벤더 모델 비일반화**: 특정 벤더의 선택자·상속·우선순위 동작을 다른 런타임의 보편 규칙으로 일반화하지 않는다.

## Change Rules

- 내부 레퍼런스 추가는 기존 3개 레퍼런스와 로딩 시점이 독립적일 때만 허용하며, 특정 벤더의 스키마·경로 목록을 복제하기 위해 추가하지 않는다.
