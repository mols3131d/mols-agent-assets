# Mols Agent Asset Skill Spec

`src/rulesync/skills/mols-agent-asset-skill/`의 패키지 구조, 3단계 점진적 로딩 모델, 설계 제약과 진화 기준을 정의한다. 요구사항은 [mols-agent-asset/prd.md](../mols-agent-asset/prd.md), 패밀리 공통 구조와 제약은 [mols-agent-asset/spec.md](../mols-agent-asset/spec.md), 실행 절차는 해당 Skill 정의가 정본이다.

## Architecture and Boundaries

### Package Structure

`SKILL.md`는 Skill 핵심 판단과 색인만 소유하고, 점진적 로딩과 패키지 설계 세부 기준은 2개 조건부 레퍼런스로 분리한다.

```mermaid
flowchart LR
    entry["SKILL.md"]

    subgraph refs["레퍼런스"]
        load["점진적 로딩"]
        pack["패키지 설계"]
    end

    shared["전역 참조"]

    entry --> load
    entry --> pack
    entry -.->|참조| shared
```

| 구분 | 파일 | 소유 내용 |
| --- | --- | --- |
| 진입점 | `SKILL.md` | Skill 적합성 확인, 핵심 작성·개선 흐름, 레퍼런스 색인 |
| 레퍼런스 | `references/progressive-loading.md` | 메타데이터→진입점→세부 자산 3단계 축소, 컨텍스트 오염 방지 |
| 레퍼런스 | `references/packaging.md` | 최소 완결 패키지, 스크립트 위임, 변형·옵션, 소비자 이식성 |
| 전역 참조 | `mols-agent-asset` | 비용 최적화, `description` 작성 기준 |

### Three-Layer Progressive Loading

대상 Skill은 `description`, `SKILL.md`, 조건부 자산의 3단계로 맥락을 점진적으로 좁힌다.

```mermaid
sequenceDiagram
    participant R as 호출자
    participant M as 메타
    participant E as 진입점
    participant C as 세부

    R->>M: 약식 탐색
    M-->>R: 후보 결정
    R->>E: 핵심 로드
    E-->>R: 경로 좁힘
    opt 조건부 필요
        E->>C: 참조·실행
        C-->>R: 결과 반환
    end
```

| 레이어 | 소유 대상 | 로드 시점 |
| --- | --- | --- |
| 메타 (`description`) | 첫 문장 100자 핵심 정보, 자산 구분 특징 | 후보 탐색 시 상시 |
| 진입점 (`SKILL.md`) | 매 활성화에 필수인 판단과 조건부 경로 | 선택 확정 후 |
| 세부 (`references/`·`scripts/`) | 조건부 상세 판단, 결정론적 실행 스크립트 | 해당 판단·실행 필요 시 |

## Design Constraints

1. 사전 노출 원칙: 선택 판단에 필요한 핵심 정보를 본문에 숨기지 않고 `description`에 드러낸다.
2. 점진적 로딩 유지: 매 활성화에 필요한 판단만 `SKILL.md`에 두고, 컨텍스트를 좁히지 못하는 빈 연결이나 짧은 조각의 과도한 분할을 금지한다.
3. 지원 파일 오인 방지: 레퍼런스·예시·템플릿 안에 호스트가 별도 Skill 진입점으로 오인할 파일을 두지 않는다.
4. 기계적 작업 위임: 안정적으로 반복되는 결정론적 작업은 자연어 설명 대신 `scripts/`나 네이티브 도구로 분리한다.
5. 패키지 완결성: 배포 패키지 내부 경로만 사용하며, 작성 저장소 전용 경로나 미선언 도구를 숨은 전제로 두지 않는다.

## Change Rules

- 내부 레퍼런스 추가는 기존 2개 레퍼런스와 로딩 시점이 독립적이고 매 활성화마다 읽을 필요가 없을 때만 허용한다.
