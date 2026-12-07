# Mols Agent Asset Spec

`src/rulesync/skills/mols-agent-asset/`의 구조, 공통 기준과 작성 레퍼런스 경계, 자산 유형 선택·하네싱 모델과 설계 제약을 정의한다. 패밀리 전체 요구사항은 [prd.md](prd.md), 실행 절차와 본문 지침은 해당 Skill 정의가 정본이다.

## Architecture and Boundaries

### Family Topology

패밀리는 작성·관리 담당(`mols-agent-asset`)과 읽기 전용 리뷰 담당(`mols-agent-asset-review`)의 2개 Skill로 구성한다. `mols-agent-asset-review`는 프론트매터 `compatibility`로 `mols-agent-asset` 의존을 명시하며, 역방향 의존이나 패키지 밖 상대 경로 공유를 두지 않는다.

```mermaid
flowchart LR
    rev["mols-agent-asset-review"]
    base["mols-agent-asset"]

    rev -.->|공통 기준 참조| base
```

### Package Structure

진입점(`SKILL.md`)에 유형 선택, 공통 지침·문장·섹션 기준, 모델 판단 기반 Skill 작성 기준을 통합하고, 공통 심화 레퍼런스 3종과 작성 전용 조건부 레퍼런스 2종(`placement-and-rules.md`, `subagent.md`)을 분리한다.

```mermaid
flowchart LR
    entry["SKILL.md"]

    subgraph global["공통 레퍼런스"]
        cost["비용 최적화"]
        desc["문구 작성"]
        prog["점진적 로딩"]
    end

    subgraph local["작성 전용"]
        rule["하네싱·Rule"]
        sub["Subagent"]
    end

    entry -.->|조건부| cost
    entry -.->|조건부| desc
    entry -.->|조건부| prog
    entry -.->|조건부| rule
    entry -.->|조건부| sub
```

| 구분 | 파일 | 소유 내용 |
| --- | --- | --- |
| 진입점·공통 | `SKILL.md` | `Goal`·`Principles`·`Boundaries`, 자산 유형 선택, 공통 작성 기준(`Writing Effective Assets`), 모델 로드 최적화 `Skill Authoring`, 로드·스킵 트리거 색인 |
| 공통 | `references/cost-efficiency.md` | 토큰·추론·탐색 비용 최적화, 기계적 위임·도구 중립성, 고비용 차단, 비용·안전 트레이드오프 |
| 공통 | `references/description-authoring.md` | 탐색·소비 판단용 한정 문자열(`description`) 본질, 첫 문장 100자 전진 배치, 신호 밀도·벤더 주의사항 |
| 공통 | `references/progressive-loading.md` | 자산 유형 비의존 점진적 공개 본질(문서·파일·동적 CLI 분기 로딩), 로드 트리거, 분리·통합·오염 점검 |
| 작성 전용 | `references/placement-and-rules.md` | 기계적 하네싱 판단, 자산 유형별 소유 결정, Rule 배치·정본·예외 보존과 안전한 중복 정리 |
| 작성 전용 | `references/subagent.md` | 권한·범위·역할 중심 Subagent 설계(런타임 기계적 하네싱, 컨텍스트 격리·최소 인계, 모델 분리, 병렬 조정·종료) |

### Asset Type Selection

자연어 자산을 만들기 전에 저장소·세션 공통 기계적 하네싱 가능 여부를 먼저 확인하고, 자연어 자산이나 특정 위임 작업의 격리 하네싱이 필요하면 로드 방식과 권한·범위·역할 분리 필요성으로 담당 유형을 결정한다.

```mermaid
flowchart TB
    start(["요구 정의"]) --> q0{"공통 기계 하네싱?"}
    q0 -->|예| mech(["도구·훅·CI·스크립트"])
    q0 -->|아니오| q1{"규칙 로드?"}
    q1 -->|예| rule(["Rule"])
    q1 -->|아니오| q2{"권한·범위·역할 분리?"}
    q2 -->|예| sub(["Subagent"])
    q2 -->|아니오| skill(["Skill"])
```

- 공통 기계 하네싱: 저장소·세션 전체에 일괄 적용할 린터·CI·pre-commit 훅·세션 권한·샌드박스·스크립트로 강제·검증 가능하면 자연어 자산 대신 기계적 하네스에 위임
- 규칙 로드: 전역·디렉터리 경로·확장자 규칙으로 자동 주입할 불변식이면 Rule(`references/placement-and-rules.md`)
- 권한·범위·역할 분리: 특정 위임 작업의 권한·컨텍스트 격리, 모델·추론 분리, 병렬 실행, 런타임 하네싱이 비용 증가와 프로바이더 종속을 정당화하면 Subagent(`references/subagent.md`)
- 그 외 현재 맥락을 공유해야 해 격리할 수 없거나 격리가 불필요한 의미·의도 기반 동적 로드 자산이면 Skill(`SKILL.md` `Skill Authoring`)

## Design Constraints

1. 단방향 명시 의존과 비결합: `mols-agent-asset-review`는 프론트매터 `compatibility`로 `mols-agent-asset` 의존을 선언하고 공통 작성 기준(`Writing Effective Assets`)과 공통 레퍼런스 3종만 참조하며, `mols-agent-asset`은 어떤 타 스킬에도 의존하지 않는다.
2. 리뷰 비침범 경계: 읽기 전용 자산 리뷰 요청을 `mols-agent-asset`이 가로채지 않는다.
3. 공통·작성 전용 컨텍스트 분리: 공통 기준과 공통 레퍼런스 3종에 Rule·Subagent 전용 규칙을 섞지 않으며, 모든 레퍼런스 색인에 진입·스킵 조건을 병기한다.
4. `description` 첫 문장 100자 제약: 생성·관리하는 자산의 `description` 첫 문장은 약식 탐색·라우팅을 위해 100자 이내로 핵심 정보를 담고, 선택·제외 조건을 본문에 숨기지 않는다.
5. 자산 성격별 집중: Skill은 모델 판단 기반 동적 로드와 자유도·구조·패키지 이식성에, Subagent는 일반 지침보다 런타임 설정 기반 권한·범위·역할 분리에, Rule은 정본 보존과 범위 계층화에 집중한다.

## Change Rules

- 새 레퍼런스 추가는 독립적인 스킵 조건이 있고 진입점(`SKILL.md`)에 통합하기에 분량이 과도할 때만 허용한다.
- 읽기 전용 리뷰 절차를 `mols-agent-asset`으로 역유입하지 않는다.
- 공통 비용·`description`·점진적 공개 정본은 이 Skill에만 두고 타 스킬에 사본을 두지 않는다.
