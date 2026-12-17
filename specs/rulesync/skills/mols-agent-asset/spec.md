# Mols Agent Asset Spec

[PRD](prd.md)의 요구사항을 만족하기 위한 `mols-agent-asset`의 수용 사례, 점진적 공개 구조, 행동 흐름, 인접 스킬 경계를 정의한다.

## Acceptance Examples

- Skill 신규 설계 (`Given` 분기 없는 단일 절차 스킬 설계 요청, 개발 문서 미요청): `When` `SKILL.md` + `references/skill.md`만 읽는다 → `Then` `Given/When/Then` 적용·반례로 검증된 `Flat Playbook` 단일 `SKILL.md`만 생성하고 개발 문서는 만들지 않는다.
- 개발 문서 없는 외부 자산 리뷰 (`Given` `specs/`가 없는 제3자 외부 Skill의 읽기 전용 리뷰 요청): `When` `SKILL.md` + `references/review.md` + `references/skill.md`만 로드하고 `dev-docs.md`는 skip → `Then` 자산 목적에서 도출한 구체 사례 대입과 보편 계약 기준으로만 `Confirmed` / `Supported` / `Hypothesis`를 구분해 보고하고 내부 STL/`Flat` 관행 강제나 개선 제안 없이 종료한다.
- 개발 문서 포함 자산 리뷰 (`Given` `prd.md`에 구현 절차가 혼입되고 자산과 드리프트된 내부 자산 리뷰 요청): `When` `review.md` Step 2에서 `references/dev-docs.md`를 추가 로드해 문서 자체 결함과 자산 정합성을 함께 평가하고 유효한 수용 사례를 Step 3 추적에 재사용 → `Then` 개발 문서 결함과 자산 결함을 구분해 `Confirmed`로 보고한다.
- 비목표 제외 반례 (`Given` 일반 README 문장만 STL로 다듬거나 단일 `description` 글자 수만 검증하는 요청): `When` `SKILL.md` `Boundaries`의 제외 경계 확인 → `Then` `mols-agent-asset` 범위를 넘기지 않고 전문 스킬(`mols-stl`, `mols-blurb`) 영역으로 구분한다.

### Transformation

- **요청 범위** — 같은 두 Skill에 대해 결함 보고만 요청하면 `review.md`로 검증해 제안 없이 보고한다. 통합 타당성만 물으면 `transformation.md`로 판단해 편집 없이 근거와 권장안을 제시한다. 통합 실행을 요청하면 정본과 참조를 갱신하고 전후 동작을 대조한다. 세 경우 모두 `skill.md`를 읽는다.
- **통합과 분리** — 한 요청에서 여러 테스트 레벨을 조합해야 하면 공통 Skill에서 필요한 레벨만 로드한다. 자산 작성과 무관하게 호출하는 범용 문구 작성 기능은 독립 Skill로 선택할 수 있어야 한다.
- **구조 변경과 튜닝** — Skill 선택은 맞지만 특정 분기의 자료를 매번 읽으면 자료 배치와 로드 조건을 조정한다. 다른 Skill이 먼저 선택되면 호출 전에 보이는 선택 신호부터 점검한다.
- **Rule 통합 반례** — 전역 규칙과 하위 예외를 합친 뒤 일반 경로에서는 같은 결과가 나와도 예외 경로에서 허용된 작업이 차단되면 통합안을 기각한다.
- **Subagent 통합 반례** — 구현자의 쓰기 권한이 검토자에게도 부여되고 런타임에서 이를 차단할 수 없으면 두 역할의 통합을 기각한다.
- **유형 전환** — 전역 Rule의 작업별 절차를 Skill로 옮길 때 `rule.md`와 `skill.md`를 함께 읽고 상시 불변식은 전역에 유지한다.
- **폐기** — 기존 Skill의 책임을 대체 Skill이 모두 충족해도 기존 이름을 직접 호출하는 작업을 함께 전환할 수 없으면 폐기를 보류한다.

## Behavior Flow

`SKILL.md`에서 요청한 결과와 대상 유형에 따라 필요한 자료만 선택한다. 유형 전환 시 양쪽 유형의 기준을 적용한다.

```mermaid
flowchart TD
    A["에이전트 자산 요청 (SKILL.md 공통 원칙·유형 표 로드)"] --> B{"요청 행동이 무엇인가?"}
    B -- "읽기 전용 리뷰" --> R1["references/review.md + 대상 유형 reference만 선택 로드"]
    R1 --> R2{"대응 개발 문서가 존재하는가?"}
    R2 -- 예 --> R3["references/dev-docs.md 로드 (문서 결함 평가 + 정합성 대조 + 수용 사례 재사용)"]
    R2 -- 아니오 --> R4["dev-docs.md skip + 자산 목적에서 구체 사례(Given/When/Then) 도출"]
    R3 --> R5["Confirmed / Supported / Hypothesis 판정 후 편집·제안 없이 보고"]
    R4 --> R5
    B -- "기존 자산 개편" --> T["transformation.md + 관련 유형 자료로 변경 효과와 보존할 동작 판단"]
    T --> U{"실행을 요청했고 적합한 변경안이 있는가?"}
    U -- 아니오 --> V["근거·권장안·제약 보고"]
    U -- 예 --> W["정본과 참조 갱신 후 동일 사례·반례로 전후 결과 비교"]
    B -- "신규 설계·작성" --> C{"기계적 harness로 해결 가능한가?"}
    C -- 예 --> Z1["linter / CI / hook / runtime 권한 / scripts로 위임 후 종료"]
    C -- 아니오 --> D["대상 유형 reference 로드 + 구체 사례·반례(Given/When/Then) 먼저 정의"]
    D --> E["과적합 없는 최소 일반 규칙 작성 (개발 문서 필요 시에만 dev-docs.md + templates/ 로드)"]
```

## Structure and Boundaries

| File / Sibling | Role | Load Timing |
| --- | --- | --- |
| `SKILL.md` | 유형 선택 표, 공통 원칙(SBE/BDD + STL + 기계 위임), 공통 경계, `References` 라우터 | `mols-agent-asset` 선택 시 상시 |
| `references/rule.md` | 전역·`glob` Rule의 적용·반례 도출, 범위 배치, 4단계 안전 중복 정리 플레이북 | Rule 설계·개편·리뷰 시에만 |
| `references/skill.md` | 독립 선택과 내부 분기 판단, 사례 쌍 도출, 구조 선택, 패키징, 실패 사례 기반 교정 | Skill 설계·개편·리뷰 시에만 |
| `references/subagent.md` | Subagent 격리 정당성(동일 모델 상속 vs 모델 분리), 위임·반례 도출, 런타임 권한 필드, 최소 인계, 조정 플레이북 | Subagent 설계·개편·리뷰 시에만 |
| `references/transformation.md` | 개편 방식 선택, 호출자 영향과 전후 동작 비교 | 기존 자산의 개편 방안 판단·실행 시에만 |
| `references/review.md` | `Confirmed` / `Supported` / `Hypothesis` 3단계 판정, 구체 사례 대입 및 단건 가설 루프 기반 읽기 전용 리뷰 플레이북 | 읽기 전용 리뷰 시에만 |
| `references/dev-docs.md` | 선택적 개발 문서(`prd.md`, `spec.md`) 작성 기준, `templates/` 연결, 개발 문서 자체 결함 및 정합성 평가 기준 | 개발 문서 작성 또는 개발 문서가 존재하는 리뷰 시에만 |
| `templates/prd.md` / `spec.md` | 선택적 패키지 외부 개발 문서 템플릿 (`spec.md`에 공유 `Acceptance Examples` 포함, `prd.md`만으로 자명하면 `spec.md` 생략) | `dev-docs.md`를 통해 개발 문서 작성 시에만 |
| `mols-blurb`, `mols-stl` 및 같은 역할의 자료·도구 | 탐색·라우팅 문구 작성·길이 검증 / 범용 문장·어휘 단문화·토큰 효율 | 해당 전문 작업 단독 수행 시 또는 [Supporting Resources](../../../../src/rulesync/skills/mols-agent-asset/SKILL.md#supporting-resources) 조건에 해당할 때 |
| `mols-documentation` / `mols-documentation-template` | 일반 사람 대상 문서 거시 구조 설계 / 범용 재사용 문서 템플릿 설계 | 일반 문서·템플릿 작업 시 |
