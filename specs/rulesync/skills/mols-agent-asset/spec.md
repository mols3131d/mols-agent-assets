# Mols Agent Asset Spec

`src/rulesync/skills/mols-agent-asset/`의 구조, 패밀리 전역 의존 경계, Rule 설계 제약과 진화 기준을 정의한다. 패밀리 전체 요구사항은 [prd.md](prd.md), 실행 절차와 레퍼런스 본문은 해당 Skill 정의가 정본이다.

## Architecture and Boundaries

### Family Topology

하위 멤버 3종은 `mols-agent-asset`을 이름으로 명시 참조하며, 역방향 의존이나 패키지 밖 상대 경로 공유를 두지 않는다.

```mermaid
flowchart LR
    subgraph members["하위 멤버"]
        skill["-skill"]
        sub["-subagent"]
        rev["-review"]
    end

    base["mols-agent-asset"]

    skill -.->|전역 참조| base
    sub -.->|전역 참조| base
    rev -.->|전역 참조| base
```

### Package Structure

전역 레퍼런스와 Rule 전용 레퍼런스를 분리해, 하위 멤버가 전역 기준을 참조할 때 Rule 전용 맥락이 섞이지 않게 한다.

```mermaid
flowchart LR
    entry["SKILL.md"]

    subgraph global["전역 레퍼런스"]
        cost["비용 최적화"]
        desc["문구 작성"]
    end

    subgraph local["Rule 전용"]
        rule["Rule 작성"]
    end

    entry --> cost
    entry --> desc
    entry --> rule
```

| 구분 | 파일 | 소유 내용 |
| --- | --- | --- |
| 진입점 | `SKILL.md` | 자산 유형 선택 기준, Rule 진입 판단, 레퍼런스 색인 |
| 전역 | `references/cost-efficiency.md` | 토큰·추론·탐색 비용 최적화, 점진적 공개, 기계적 위임, 인간 가독성 |
| 전역 | `references/description-authoring.md` | `description` 작성 기준(첫 문장 100자 이내, 자산 구분 특징) |
| Rule 전용 | `references/rule-authoring.md` | 전역·경로·확장자 배치, 정본·투영 구분, 예외 보존과 안전한 중복 정리 |

### Asset Type Selection

자산 유형은 로드 방식과 격리·하네싱 필요성으로 결정한다.

```mermaid
flowchart TB
    start(["요구 정의"]) --> q1{"규칙 로드?"}
    q1 -->|예| rule(["Rule"])
    q1 -->|아니오| q2{"격리·권한·병렬?"}
    q2 -->|예| sub(["Subagent"])
    q2 -->|아니오| skill(["Skill"])
```

- 규칙 로드: 전역·디렉터리 경로·확장자 규칙으로 로드할 자산이면 `mols-agent-asset`
- 격리·권한·병렬: 컨텍스트·모델·추론·권한·작업 범위 분리나 병렬 실행·기계적 하네싱이 필요하면 `mols-agent-asset-subagent`
- 그 외 `description` 기반 의도 선택 자산이면 `mols-agent-asset-skill`

## Design Constraints

1. 단방향 명시 참조: 하위 멤버는 폴더 밖 상대 경로(`../`) 대신 `mols-agent-asset` 이름으로 전역 레퍼런스만 참조하며, `mols-agent-asset`은 하위 멤버에 의존하지 않는다.
2. 비침범 선택 경계: 유형이 확정된 Skill·Subagent 작성이나 리뷰 요청을 `mols-agent-asset`이 가로채지 않는다.
3. 전역·Rule 컨텍스트 분리: 하위 멤버가 참조하는 전역 레퍼런스에 Rule 전용 규칙을 섞지 않는다.
4. `description` 첫 문장 100자 제약: 패밀리 내 모든 자산과 생성 대상 자산의 `description` 첫 문장은 약식 탐색·라우팅을 위해 100자 이내로 핵심 정보를 담는다.
5. Rule 정본·범위 보존: 파생·투영 사본은 직접 수정하지 않고 정본에서 수정하며, 중복 정리 시 적용 범위와 의도된 예외를 훼손하지 않는다.

## Change Rules

- 새 전역 레퍼런스 추가는 2개 이상 멤버가 반복 참조하고 독립 로딩 가치가 있을 때만 허용한다.
- Skill·Subagent·Review의 세부 절차를 `mols-agent-asset`으로 역유입하지 않는다.
- 전역 비용·`description` 정본은 이 Skill에만 두고 하위 멤버에 사본을 두지 않는다.
