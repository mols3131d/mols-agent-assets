# Mols Agent Asset Spec

`src/rulesync/skills/mols-agent-asset/`의 구조, 패밀리 공통 의존·권한 경계, 설계 제약과 진화 기준을 정의한다. 목적과 요구사항은 [prd.md](prd.md), 실행 절차와 공유 레퍼런스 본문은 해당 Skill 정의가 정본이다.

## Architecture and Boundaries

### Family Topology

하위 전문 Skill은 `mols-agent-asset`을 이름으로 명시 참조하며, 역방향 의존이나 폴더 밖 상대 경로 공유를 두지 않는다.

```mermaid
flowchart LR
    subgraph children["하위 Skill"]
        skill["-skill"]
        rule["-rule"]
        subagent["-subagent"]
        validate["-validate"]
    end

    base["공통 기반"]
    eval(["Eval 보류"])

    skill -.->|참조| base
    rule -.->|참조| base
    subagent -.->|참조| base
    validate -.->|참조| base
    validate -.->|분리| eval
```

- 공통 기반: `mols-agent-asset`
- 하위 Skill: `mols-agent-asset-skill`, `mols-agent-asset-rule`, `mols-agent-asset-subagent`, `mols-agent-asset-validate`

### Shared References Layout

`SKILL.md`는 교차 자산 선택 기준과 색인만 유지하고, 4개 공유 레퍼런스는 필요한 판단에 따라 개별 로드한다.

```mermaid
flowchart LR
    entry["SKILL.md"]

    subgraph refs["공유 레퍼런스"]
        cost["비용 최적화"]
        desc["문구 작성"]
        auth["권한·이식성"]
        evid["근거 수준"]
    end

    entry --> cost
    entry --> desc
    entry --> auth
    entry --> evid
```

- 비용 최적화 (`references/cost-efficiency.md`): 토큰·추론·라우팅 비용 최소화, 표면 분리와 잡음 차단
- 문구 작성 (`references/description-authoring.md`): Skill·Rule·Agent 공통 `description` 작성법
- 권한·이식성 (`references/authority-and-portability.md`): 권한 소유자, 핵심·로컬 차이, 이식성, 신뢰 경계
- 근거 수준 (`references/evidence.md`): `verified`·`simulated`·`inferred`·`unknown` 공통 기준

### Cross-Asset Fit Gate

자산 유형이 확정되기 전에는 파일 형식이 아니라 책임과 가장 직접적인 적용 수단으로 유형을 고른다.

```mermaid
flowchart TB
    start(["요구 정의"]) --> q1{"상시 안전?"}
    q1 -->|예| always["Rule·내장"]
    q1 -->|아니오| q2{"구조 범위?"}
    q2 -->|예| toRule(["-rule"])
    q2 -->|아니오| q3{"격리·위임?"}
    q3 -->|예| toSub(["-subagent"])
    q3 -->|아니오| toSkill(["-skill"])
```

- 상시 안전: 항상 지켜야 할 권한·안전 불변식은 Rule 또는 런타임 내장 제어로 강제 (선택적 라우팅 금지)
- 구조 범위: 경로·디렉터리·glob로 적용 대상을 정할 수 있으면 `-rule`
- 격리·위임: 독립 실행·권한 분리·병렬 관점이 필요하면 `-subagent`, 아니면 `-skill`

### Authority and Trust Layers

결정 대상별 소유자는 계층으로 분리하며, 외부 출처 자산은 신뢰 경계 밖에 둔다.

```mermaid
flowchart TB
    ext["외부 자산"]

    subgraph layers["권한 소유자"]
        l1["1. 사용자"]
        l2["2. 프레임워크"]
        l3["3. 런타임"]
        l4["4. 저장소"]
        l5["5. 개별 자산"]
        l1 --> l2 --> l3 --> l4 --> l5
    end

    ext -.->|비신뢰 검토| layers
```

- 1. 사용자·프로젝트(목표·범위) → 2. 원본 프레임워크(정본 형식) → 3. 대상 런타임(고유 동작) → 4. 저장소 규칙(로컬 차이) → 5. 개별 자산(고유 요구)
- 외부 자산: 비신뢰 근거로 취급하며, 출처·라이선스 보존 후 검토하되 자동 실행·지침 수용 금지

## Design Constraints

아래 제약은 패밀리 공통으로 적용된다.

1. **단방향 명시 의존과 패키지 완결성**: 하위 Skill은 단독 배포 가능해야 하며, 공통 가이던스는 폴더 밖 상대 경로(`../`) 대신 `mols-agent-asset` 이름으로 명시 참조한다. `mols-agent-asset`은 하위 Skill의 세부 절차에 의존하지 않는다.
2. **비침범 활성화 경계**: 단일 자산 유형 작업이나 독립 검증 요청이 명확하면 `mols-agent-asset`이 가로채지 않고 해당 하위 Skill에 남긴다.
3. **공통 정본 비복제와 선택 로딩**: 비용·`description`·권한·근거 정본은 `mols-agent-asset`에만 두고 하위 Skill에 사본을 두지 않는다. 4개 공유 레퍼런스는 필요할 때만 개별 로드되도록 독립 유지한다.
4. **권한 비중첩**: 더 좁은 소유자는 자기 범위의 제약을 추가할 수 있지만 다른 소유자의 계약을 암묵적으로 재정의하지 않는다.
5. **신뢰·근거 경계 보존**: 외부 자산의 코드·지침은 검토만으로 실행·수용하지 않으며, 정적 판단을 런타임 성능 검증으로 확대하지 않는다.

## Change Rules

- 새 공통 레퍼런스 추가는 2개 이상의 하위 Skill이 반복 참조하고 독립 로딩·재사용 가치가 있으며 기존 4개 레퍼런스에 적합한 소유자가 없을 때만 허용한다.
- 유형별 세부 절차가 `mols-agent-asset`으로 역유입되는 변경은 허용하지 않는다.
