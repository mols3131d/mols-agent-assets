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

공통 작성 기준(`SKILL.md`의 `Writing Effective Assets`)과 전역 레퍼런스 3종을 로컬(하네싱·배치·Rule) 레퍼런스와 분리해, 하위 멤버가 공통 기준을 참조할 때 로컬 배치·Rule 맥락이 섞이지 않게 한다.

```mermaid
flowchart LR
    entry["SKILL.md"]

    subgraph global["전역 레퍼런스"]
        cost["비용 최적화"]
        desc["문구 작성"]
        prog["점진적 로딩"]
    end

    subgraph local["로컬(하네싱·배치·Rule)"]
        rule["하네싱·Rule"]
    end

    entry --> cost
    entry --> desc
    entry --> prog
    entry --> rule
```

| 구분 | 파일 | 소유 내용 |
| --- | --- | --- |
| 진입점·공통 | `SKILL.md` | `Goal`·`Principles`·`Boundaries`, 자산 유형 선택, 공통 지침·문장·섹션 작성 기준(`Writing Effective Assets`), 레퍼런스 색인 |
| 전역 | `references/cost-efficiency.md` | 토큰·추론·탐색 비용 최적화, 기계적 위임·도구 중립성, 고비용 차단, 비용·안전 트레이드오프 |
| 전역 | `references/description-authoring.md` | 탐색·소비 판단용 한정 문자열(`description`) 본질, 첫 문장 100자 전진 배치, 신호 밀도·벤더 주의사항 |
| 전역 | `references/progressive-loading.md` | 자산 유형 비의존 점진적 공개 본질(문서·파일·동적 CLI 분기 로딩), 로드 트리거, 분리·통합·오염 점검 |
| 로컬 | `references/placement-and-rules.md` | 기계적 하네싱 판단, 자산 유형별 소유 결정, Rule 배치·정본·예외 보존과 안전한 중복 정리 |

### Asset Type Selection

자연어 자산을 만들기 전에 저장소·세션 공통 기계적 하네싱 가능 여부를 먼저 확인하고, 자연어 자산이나 특정 위임 작업의 격리 하네싱이 필요하면 로드 방식과 격리 필요성으로 담당 유형을 결정한다.

```mermaid
flowchart TB
    start(["요구 정의"]) --> q0{"공통 기계 하네싱?"}
    q0 -->|예| mech(["도구·훅·CI·스크립트"])
    q0 -->|아니오| q1{"규칙 로드?"}
    q1 -->|예| rule(["Rule"])
    q1 -->|아니오| q2{"작업별 격리·병렬?"}
    q2 -->|예| sub(["Subagent"])
    q2 -->|아니오| skill(["Skill"])
```

- 공통 기계 하네싱: 저장소·세션 전체에 일괄 적용할 린터·CI·pre-commit 훅·세션 권한·샌드박스·스크립트로 강제·검증 가능하면 자연어 자산 대신 기계적 하네스에 위임
- 규칙 로드: 전역·디렉터리 경로·확장자 규칙으로 로드할 자산이면 `mols-agent-asset`
- 작업별 격리·병렬: 특정 위임 작업만 컨텍스트·모델·추론·권한·작업 범위를 분리하거나 병렬 실행·역할별 런타임 하네싱이 필요하면 `mols-agent-asset-subagent`
- 그 외 동일 컨텍스트 내 `description` 기반 의도 선택 자산이면 `mols-agent-asset-skill`

## Design Constraints

1. 단방향 명시 참조와 단독 설치 지원: 하위 멤버는 폴더 밖 상대 경로(`../`) 대신 `mols-agent-asset` 이름으로 공통 작성 기준(`SKILL.md`의 `Writing Effective Assets`)과 전역 레퍼런스 3종만 참조하며, `mols-agent-asset`은 하위 멤버에 의존하지 않는다(동반 스킬 미설치 시 한계를 알리고 공통 기준 범위 안에서만 지원).
2. 비침범 선택 경계: 유형이 확정된 Skill·Subagent 작성이나 리뷰 요청을 `mols-agent-asset`이 가로채지 않는다.
3. 전역·Rule 컨텍스트 분리: 공통 지침·문장·섹션 기준과 전역 레퍼런스에 Rule 전용 규칙을 섞지 않는다.
4. `description` 첫 문장 100자 제약: 패밀리 내 모든 자산과 생성 대상 자산의 `description` 첫 문장은 약식 탐색·라우팅을 위해 100자 이내로 핵심 정보를 담는다.
5. Rule 정본·범위 보존: 파생·투영 사본은 직접 수정하지 않고 정본에서 수정하며, 중복 정리 시 적용 범위와 의도된 예외를 훼손하지 않는다.

## Change Rules

- 새 전역 레퍼런스 추가는 2개 이상 멤버가 반복 참조하고 독립 로딩 가치가 있을 때만 허용한다.
- Skill·Subagent·Review의 세부 절차를 `mols-agent-asset`으로 역유입하지 않는다.
- 전역 비용·`description`·점진적 로딩 정본은 이 Skill에만 두고 하위 멤버에 사본을 두지 않는다.
