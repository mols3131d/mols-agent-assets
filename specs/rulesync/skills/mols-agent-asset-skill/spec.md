# Mols Agent Asset Skill Spec

`src/rulesync/skills/mols-agent-asset-skill/`의 패키지 구조, 고신호 Skill 설계 모델, 설계 제약과 진화 기준을 정의한다. 요구사항은 [mols-agent-asset/prd.md](../mols-agent-asset/prd.md), 패밀리 공통 구조와 전역 점진적 로딩 기준은 [mols-agent-asset/spec.md](../mols-agent-asset/spec.md), 실행 절차는 해당 Skill 정의가 정본이다.

## Architecture and Boundaries

### Package Structure

`SKILL.md`는 Skill 설계 목표·원칙·경계와 4단계 작성·개선 흐름을 소유하고, 고신호 설계 세부 기준과 패키지 구조 기준은 2개 조건부 레퍼런스로 분리한다. 점진적 로딩은 패밀리 공통 기준이므로 `mols-agent-asset` 전역 레퍼런스를 참조한다.

```mermaid
flowchart LR
    entry["SKILL.md"]

    subgraph refs["레퍼런스"]
        design["스킬 설계"]
        pack["패키지 설계"]
    end

    shared["전역 참조"]

    entry --> design
    entry --> pack
    entry -.->|참조| shared
```

| 구분 | 파일 | 소유 내용 |
| --- | --- | --- |
| 진입점 | `SKILL.md` | `Goal`·`Principles`·`Boundaries`, 적합성 확인, 4단계 `Authoring Flow`, 레퍼런스 색인 |
| 레퍼런스 | `references/skill-design.md` | Skill 활성화 가치, 자유도 보정, 실행 구조(Playbook vs 가이드), 실패·고비용 게이트, 출시 전 점검 |
| 레퍼런스 | `references/packaging.md` | 최소 완결 패키지, 스크립트 위임·도구 중립성, 변형·옵션, 소비자 이식성 |
| 전역 참조 | `mols-agent-asset` | 공통 지침·문장·섹션 작성 기준, 비용 최적화, `description` 작성 기준, 점진적 로딩 |

### Skill Design Craft Model

좋은 Skill은 형식 충족을 넘어 작업의 취약성과 맥락 의존도에 맞게 자유도를 보정하고, 불필요한 설명을 덜어내 실제 실행 신뢰도를 높인다.

```mermaid
flowchart TB
    job(["대상 작업"]) --> q1{"결정론·취약?"}
    q1 -->|예| low(["낮은 자유도"])
    q1 -->|아니오| q2{"단계 분기·검증?"}
    q2 -->|예| mid(["중간 자유도"])
    q2 -->|아니오| high(["높은 자유도"])
```

| 자유도 | 대상 작업 성격 | 지침·구조 수단 |
| --- | --- | --- |
| 낮음 | 스키마, 경로, 보안 경계, 파괴적 변경, 반복 규격 검증 | 엄격한 순서, 차단 게이트, 네이티브 도구·동봉 스크립트 |
| 중간 | 리뷰, 디버깅, 조사 등 앞 결과에 따른 분기·검증 | 조건부 스킵, 단건 가설·검증 반복 선형 `Playbook` |
| 높음 | 설계, 리팩토링, 문서 작성 등 맥락 의존적 해법 | `Goal`·`Principles`·`Boundaries` 중심 판단 가이드 |

## Design Constraints

1. 고신호 선별과 비소유 배제: 일반 상식 복제와 소유하지 않는 외부 관행(출력 양식, 타 영역 절차) 설명을 배제하고, 모델 기본값으로 실패하는 판단·계약·경계에 집중한다.
2. 작업별 자유도 보정: 취약하고 결정론적인 작업은 스크립트·게이트로 고정하고, 맥락 의존적 작업에 과잉 절차를 강제하지 않는다.
3. 상단 불변식과 자연스러운 흐름: `Goal`·`Principles`·`Boundaries`를 상단에 모아 반복을 없애고, 형식적인 요약표·모호한 숫자 예시·내부 모순을 제거한다.
4. 실패 정직성과 고비용 차단: 도구 부재·실패·정보 부족을 숨기지 않고, 고비용·비가역 작업은 기존 검증 기록 재사용을 우선하며 안전한 환경·기준·사용자의 명시적 지시와 허가가 모두 명확할 때만 허용한다.
5. 패키지 완결성과 도구 중립성: 지원 파일 오인(`SKILL.md` 중첩 등)과 패키지 밖 상대 경로를 막고, 동봉 스크립트는 특정 런너를 고정하지 않고 메타데이터와 환경 도구 체인을 준수한다.

## Change Rules

- 내부 레퍼런스 추가는 기존 2개 레퍼런스(`skill-design`, `packaging`)와 로딩 시점이 독립적이고 매 활성화마다 읽을 필요가 없을 때만 허용한다.
- 자산 유형 공통 기준(지침·문장·섹션 작성, 비용 최적화, `description`, 점진적 로딩)은 이 Skill에 복제하지 않고 `mols-agent-asset`을 참조한다.
