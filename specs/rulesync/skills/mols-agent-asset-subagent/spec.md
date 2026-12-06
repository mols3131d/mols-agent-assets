# Mols Agent Asset Subagent Spec

`src/rulesync/skills/mols-agent-asset-subagent/` 고유의 패키지 구조, 실행 역할별 경계, 독립 위임·종료 모델, 설계 제약과 진화 기준을 정의한다. 요구사항은 [prd.md](prd.md), 패밀리 공통 구조와 제약은 [mols-agent-asset](../mols-agent-asset/spec.md), 실행 절차는 해당 Skill 정의가 정본이다.

## Architecture and Boundaries

### Package Structure

`SKILL.md`는 존재 정당성 판단과 실행 역할 분리를 소유하고, 호출·권한, 인계·협업, 튜닝·리뷰 세부 기준은 3개 레퍼런스로 분리한다.

```mermaid
flowchart LR
    entry["SKILL.md"]

    subgraph refs["레퍼런스"]
        inv["호출·권한"]
        hand["인계·협업"]
        tune["튜닝·리뷰"]
    end

    shared["공통 기반"]

    entry --> inv
    entry --> hand
    entry --> tune
    entry -.->|참조| shared
```

- 호출·권한 (`references/invocation-and-capabilities.md`): 최상위·위임 호출 제어, 최소 권한, 최종 결정권
- 인계·협업 (`references/handoff-and-orchestration.md`): 최소 인계, 기준 상태, 독립성, 협업 소유권, 종료
- 튜닝·리뷰 (`references/tuning-and-review.md`): 런타임 튜닝, 위임 단순화, 에이전트·협업 품질 리뷰

### Top-Level Execution Boundary

최상위 직접 선택 실행에서는 사용자·프로젝트와의 목표·승인 경계를 기준으로 독립 책임을 수행한다.

```mermaid
flowchart TB
    user["사용자"] -->|목표·승인| main["최상위 Agent"]
    main --> out(["결정 결과"])
```

### Delegated Subagent Boundary

위임 실행에서는 호출자·리드가 조정과 최종 결정권을 유지하고, 워커는 읽기 기본·최소 권한으로 근거와 후보만 반환한다.

```mermaid
flowchart TB
    caller["호출자"] -->|최소 인계| worker["Subagent"]
    worker -->|근거·후보| caller
```

### Independent Delegation and Termination

독립 다중 위임에서는 선행 결론 오염을 막고, 실패·제약을 투명하게 반환하며, 리드가 최종 조정과 종료를 소유한다.

```mermaid
sequenceDiagram
    participant L as 리드
    participant A as 워커A
    participant B as 워커B

    par 독립 탐색
        L->>A: 최소 맥락
    and
        L->>B: 최소 맥락
    end

    A-->>L: 근거·후보
    alt 정상 완료
        B-->>L: 근거·후보
    else 실패·부재
        B-->>L: 실패 명시
    end
    Note over L,B: 리드 조정 후 종료
```

- 독립 탐색에는 동료 결론·사전 가설을 주입하지 않으며, 경계 인계에는 기준 상태를 포함한다.

## Design Constraints

1. **존재 정당성 선행**: 독립 최상위 책임이나 실질적 위임 이점(전문화·격리·권한·독립 관점·협업)이 없으면 별도 Agent·Subagent를 만들지 않는다.
2. **실행 역할 비혼동**: 최상위 실행 경계(사용자·프로젝트)와 위임 실행 경계(호출자·동료)를 구분하고, 최상위 전용 Agent에 위임 이점 부재 기준을 적용하지 않는다.
3. **현실적 제어 표기**: 호출 차단·격리·병렬성·중첩 위임은 런타임 내장 지원 여부를 구분하며, 미지원 제약을 프롬프트로 강제한다고 쓰지 않는다.
4. **최소 권한과 최종 결정권 고정**: 위임 워커는 읽기 전용을 기본으로 두고, 파괴적 변경·배포·병합·승인 권한은 명시적 필요가 없는 한 호출자와 사용자에 남긴다.
5. **독립성·신선도·종료 보장**: 독립 위임의 선행 결론 비주입, 경계 인계의 기준 상태 포함, 무제한 재귀·순환 위임·전달 전용 중간 에이전트 금지를 고정한다.

## Change Rules

- 내부 레퍼런스 추가는 기존 3개 레퍼런스와 로딩 시점이 독립적일 때만 허용하며, 특정 벤더의 설정 필드나 도구 별칭 정본을 복제하지 않는다.
