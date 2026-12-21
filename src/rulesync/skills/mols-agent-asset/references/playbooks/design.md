# Asset Design Playbook

신규 자산을 설계할 때는 본문보다 관측 가능한 행동 계약을 먼저 정한다. 설계 단계에서 런타임 Eval을 실행하거나 러너를 구축하지 않는다.

## Steps

### 1. Problem, Environment & Ownership

- 해결할 실패나 판단 공백, 호출자, 비목표를 특정한다.
- 범용 자산인지 저장소 전용인지 구분한다. 대상 런타임이 지원하는 기능과 인접 자산·기계적 수단을 확인한다.
- 작성 저장소 고유의 도구나 경로를 범용 자산의 전제로 삼지 않는다.

| Condition | Action |
| --- | --- |
| 기계적으로 해결 가능 | 린터, CI, 훅, 런타임 권한, 스크립트 등에 맡기고 종료 |
| 적합한 기존 소유자가 있음 | [Transformation](transformation.md)에서 변경 필요성을 판단하되 설계만 요청받으면 편집하지 않음 |
| 핵심 요구·런타임 전제가 모호함 | 가정과 미결 질문을 밝히고 해당 결정을 보류 |

### 2. Behavior Contract & Dev Docs

- 적용 사례와 제외·경계 반례로 외부에서 관측할 결과를 정한다. 내부 파일 구조는 아직 고정하지 않는다.
- 문서 작성 여부·양식·배치는 [Development Docs](../dev-docs.md)를 따른다.
- Skill의 기본 계약·행동 설계 문서를 작성할 때만 [eval.yaml](../../templates/eval.yaml)을 사용한다.

| Contract | Expression |
| --- | --- |
| 범위·전제 | `description`, `metadata.skill`, `metadata.scope`(`portable` 또는 `repo-local`), `metadata.preconditions` |
| 활성 불변식 | 활성 시나리오별 `config[].assert`에 `skill-used`와 공통 금지 행동 명시 |
| 행동·경계 | `tests[].assert`에 기대 결과·보류·대안은 `llm-rubric`, 위반 행동은 `not-llm-rubric`으로 명시 |
| 제외 | 인접 Skill이나 기계적 수단의 책임은 별도 시나리오에서 `not-skill-used`로 검증 |

### 3. Architecture & Design Gate

- 단일 유형으로 충분하면 하나로 둔다. 적용 시점·독립 선택·격리 요구가 다를 때만 책임을 나눈다.
- 배분한 유형의 기준만 읽고 사례를 보완한다. [Rule](../rule.md)은 적용 범위, [Skill](../skill.md)은 진입·분기 구조, [Subagent](../subagent.md)는 격리와 인계 경계를 정한다.
- 분리 비용보다 이득이 작은 파일·자산 분할을 제거하고 인접 자산과 선택 경계를 대조한다.
- `Complex` Skill은 각 분기에서 읽고 생략할 파일을 사례에 반영한다. 기본 `eval.yaml`을 쓰면 개발 문서 기준에 따라 `load`·`skip`을 완성한다.
- 설계만 요청받으면 행동 계약, 분기별 자료, 책임과 유형 배분, 대안별 장단점, 미결 사항을 보고하고 멈춘다.

### 4. Implement & Trace

- 구현을 요청받으면 확정한 구조와 유형 기준에 따라 편집 정본을 작성한다. 문장·`description`·비용 정리가 필요하면 [Refinement](refinement.md)를 이어서 적용한다.
- 최종 검증에서 선택·제외·행동·경계 사례를 모두 추적하고 분기별 실제 진입·생략 조건을 계약과 대조한다.
