# Mols Agent Asset Validate Spec

`src/rulesync/skills/mols-agent-asset-validate/` 고유의 읽기 전용 검증 구조, 판정 경계, 기준선 재검증 상태 모델, 설계 제약과 진화 기준을 정의한다. 요구사항은 [prd.md](prd.md), 패밀리 공통 구조와 제약은 [mols-agent-asset](../mols-agent-asset/spec.md), 실행 절차는 해당 Skill 정의가 정본이다.

## Architecture and Boundaries

### Package Structure

`mols-agent-asset-validate`은 대상 자산을 수정하지 않으며, 결정론적·의미론적 검증, 대상 계약, 기준선 재검증을 4개 레퍼런스로 분리한다.

```mermaid
flowchart LR
    entry["SKILL.md"]

    subgraph refs["레퍼런스"]
        det["결정론"]
        sem["의미론"]
        con["대상 계약"]
        rev["재검증"]
    end

    shared["공통 기반"]

    entry --> det
    entry --> sem
    entry --> con
    entry --> rev
    entry -.->|참조| shared
```

- 결정론 (`references/deterministic.md`): 기계적 규격, 기존 검증기 재사용, 원본·투영 차이
- 의미론 (`references/semantic.md`): 계약 표현 일치, 소비자 이식성, 안전·우회 경계
- 대상 계약 (`references/asset-contracts.md`): Skill·Rule·Subagent 및 관련 자산 핵심 검증 계약
- 재검증 (`references/revalidation.md`): 이전 결과 보존과 현재 스냅샷 기준선 재검증

### Validation and Claim Boundary

결정론적 통과, 의미론적 통과, 런타임 성능 보증은 서로 다른 주장이며 자동으로 승격되지 않는다.

```mermaid
flowchart TB
    basis["외부 기준"] --> det["결정론 검증"]
    basis --> sem["의미론 검증"]
    det --> detRes["결정론 판정"]
    sem --> semRes["의미론 판정"]
    detRes -.->|승격 금지| semRes
    semRes -.->|승격 금지| eval(["성능 평가"])
```

- 외부 기준: 사용자 요구, 명세, 공식 규격, 승인 소유자 (자기 문구 순환 검증 금지, 추론 기준은 `inferred` 표기)
- 결정론 판정: `pass` · `fail` · `not_run` · `unknown` / 의미론 판정: `pass` · `fail` · `unknown`

### Fresh Revalidation States

이전 검증 결과나 기준선은 수정·덮어쓰기하지 않고, 현재 스냅샷의 관찰 근거로 상태를 새로 판정한다.

```mermaid
stateDiagram-v2
    direction LR
    state "기준 비교" as cmp

    [*] --> cmp : 보존
    cmp --> resolved : 해소
    cmp --> unresolved : 잔존
    cmp --> superseded : 변경
    cmp --> not_retested : 부족
    [*] --> new : 신규

    resolved --> [*]
    unresolved --> [*]
    superseded --> [*]
    not_retested --> [*]
    new --> [*]
```

- `resolved`(결함 해소), `unresolved`(결함 잔존), `superseded`(계약·구조 변경), `not_retested`(도구·근거 부족), `new`(현재 스냅샷 신규 발견)

## Design Constraints

1. **읽기 전용 고정**: 검증 중 대상 자산이나 이전 검증 결과를 수정·덮어쓰기하지 않는다. 계약 자체의 결함이나 설계 대안은 별도 설계·리뷰 항목으로 분리한다.
2. **비순환 기준 선행**: 의미론적 검증은 반드시 외부 계약 기준을 먼저 식별하며, 구조에서 추론한 기준은 `inferred`로 구분한다.
3. **기존 검증기 우선**: 원본 프레임워크 검증기·파서·스키마가 보장하는 규칙을 별도 스크립트나 문자열 검사로 중복 구현하지 않는다.
4. **단계 간 승격과 실패 은폐 금지**: 실패(`fail`)와 미실행(`not_run`·`unknown`)을 구분하고, 결정론 통과 → 의미론 통과 → 런타임 성능 보증으로 자동 승격하지 않는다.
5. **분류 비확장**: Prompt·도구·가드레일·Hook·설정·스크립트·픽스처 같은 관련 자산은 전용 하위 분류 체계를 신설하지 않고 공통 계약과 공식 규격으로 검증한다.

## Change Rules

- 새 레퍼런스 추가는 기존 4개 검증 축과 독립된 검증 축이 생길 때만 허용하며, 특정 관련 자산(Prompt·Hook·MCP 등)을 위한 전용 유형 체계를 신설하지 않는다.
