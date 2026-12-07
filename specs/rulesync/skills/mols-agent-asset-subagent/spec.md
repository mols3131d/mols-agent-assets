# Mols Agent Asset Subagent Spec

`src/rulesync/skills/mols-agent-asset-subagent/`의 패키지 구조, 도입 판별 모델, 격리·병렬 위임 구조, 설계 제약과 진화 기준을 정의한다. 요구사항은 [mols-agent-asset/prd.md](../mols-agent-asset/prd.md), 패밀리 공통 구조와 제약은 [mols-agent-asset/spec.md](../mols-agent-asset/spec.md), 실행 절차는 해당 Skill 정의가 정본이다.

## Architecture and Boundaries

### Package Structure

`SKILL.md`는 Subagent 도입 정당성과 비용 트레이드오프 판단을 소유하고, 기계적 하네싱과 인계·병렬 실행 세부 기준은 2개 조건부 레퍼런스로 분리한다.

```mermaid
flowchart LR
    entry["SKILL.md"]

    subgraph refs["레퍼런스"]
        harn["하네싱·권한"]
        hand["인계·병렬"]
    end

    shared["전역 참조"]

    entry --> harn
    entry --> hand
    entry -.->|참조| shared
```

| 구분 | 파일 | 소유 내용 |
| --- | --- | --- |
| 진입점 | `SKILL.md` | Subagent 도입 게이트, 비용·중립성 트레이드오프, 레퍼런스 색인 |
| 레퍼런스 | `references/harnessing-and-isolation.md` | 도구·권한·샌드박스 기계적 하네싱, 모델·추론 분리, 프로바이더 제약 |
| 레퍼런스 | `references/handoff-and-parallelism.md` | 최소 인계, 컨텍스트 격리, 병렬 실행, 결과 계약과 종료 조건 |
| 전역 참조 | `mols-agent-asset` | 공통 지침·문장·섹션 작성 기준, 비용 최적화, `description` 작성 기준, 점진적 로딩 |

### Subagent Adoption Gate

실행 비용 증가와 프로바이더 종속성을 감수할 실질적 이점이 있을 때만 Subagent를 도입한다.

```mermaid
flowchart TB
    start(["위임 검토"]) --> q1{"분리·병렬 필요?"}
    q1 -->|아니오| toSkill(["Skill 유지"])
    q1 -->|예| q2{"비용 대비 이득?"}
    q2 -->|예| sub(["Subagent"])
    q2 -->|아니오| keep(["단일 유지"])
```

| 도입 조건 | 설계 포인트 |
| --- | --- |
| 컨텍스트 분리 | 전체 대화 대신 맡긴 판단에 필요한 최소 맥락만 인계 |
| 모델·추론 분리 | 작업 난이도와 속도에 맞는 모델 등급·추론 수준 지정 |
| 권한·작업 범위 분리 | 읽기 전용 기본, 필요 최소 도구 제한과 샌드박스 강제 |
| 병렬 실행 | 독립 탐색 워커 간 선행 결론 비주입, 호출자 조정 후 종료 |
| 기계적 하네싱 | 자연어 지시보다 런타임 설정 필드로 제약 강제 |

### Isolated Parallel Delegation

독립 병렬 위임에서는 선행 결론 오염을 막고 실패를 투명하게 반환하며, 호출자가 최종 조정과 종료를 소유한다.

```mermaid
sequenceDiagram
    participant L as 호출자
    participant A as 워커A
    participant B as 워커B

    par 독립 실행
        L->>A: 최소 맥락
    and
        L->>B: 최소 맥락
    end

    A-->>L: 결과·근거
    alt 정상 완료
        B-->>L: 결과·근거
    else 실패·부재
        B-->>L: 실패 명시
    end
    Note over L,B: 호출자 조정 후 종료
```

## Design Constraints

1. 비용 대비 정당성 선행: 컨텍스트·모델·권한·병렬성 이점이 실행 비용 증가와 프로바이더 종속을 정당화하지 않으면 Skill이나 단일 컨텍스트로 유지한다.
2. 기계적 하네싱 우선: 도구 제한, 읽기 전용 모드, 호출 차단처럼 런타임이 지원하는 제약은 자연어 프롬프트 대신 설정 필드로 강제한다.
3. 프로바이더 한계 명시: 프로바이더마다 다른 설정과 미지원 기능(격리·병렬성·호출 차단)을 공통 보장처럼 표기하지 않는다.
4. 최소 권한과 최종 결정권 유지: 워커는 읽기 전용을 기본으로 두고 파괴적 변경·배포·병합·승인 권한은 호출자 경계에 남긴다.
5. 최소 인계와 종료 보장: 전체 대화 복제와 독립 워커 간 선행 결론 주입을 금지하고, 실패 노출과 명확한 종료 조건을 둔다.

## Change Rules

- 내부 레퍼런스 추가는 기존 2개 레퍼런스와 로딩 시점이 독립적일 때만 허용한다.
- 빠르게 변하는 벤더별 설정 필드와 도구 별칭 정본은 복제하지 않고 공식 출처를 확인한다.
