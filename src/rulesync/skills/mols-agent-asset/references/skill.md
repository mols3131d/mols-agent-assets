# Skill Design

## Steps

### 1. Examples

- 본문 작성 전에 반증 가능한 사례 쌍을 정한다(`Given` 요청·상태 → `When` 선택·로드/생략·행동 → `Then` 관측 결과).
- `Select` / `Exclude`로 `description` 근거를 세우고 `Action` / `Branch`, `Fallback` / `Stop`을 포함한다.
- 분기나 상호작용이 복잡하면 Mermaid(`flowchart`, `stateDiagram-v2`, `sequenceDiagram`)로 흐름을 검증한다.

### 2. Selection

- 독립 호출이 필요한 책임은 별도 Skill로 둔다.
- 호출 전에 요청과 `description`만으로 각 Skill을 구분할 수 있는지 확인한다.
- 공통 진입점을 선택한 뒤에만 필요한 작업은 내부 분기로 두고 필요한 분기를 조합한다.

### 3. Shape

사례의 분기를 처리할 수 있는 가장 단순한 구조를 고른다.

| Shape | When to Use | Layout |
| --- | --- | --- |
| `Flat Context` | 분기 없이 원칙·기준·문체 주입 | 단일 `SKILL.md` 목록 (`Goal`·`Workflow` 생략) |
| `Flat Playbook` | 분기 없는 단일 목적 절차·반복 판단 | 단일 `SKILL.md` 순차 단계, 생략·종료 조건, 경계 |
| `Complex` | 실행 중 대상·행동·상태에 따라 맥락·행동이 달라질 때 | `Complex Skills` 기준 적용 |

신규 `SKILL.md`를 작성할 때만 선택한 구조의 템플릿을 참고하고, 실제 파일명은 `SKILL.md`로 저장한다.

- `Flat Context` · `Flat Playbook`: [skill-flat/SKILL.tmpl.md](../templates/skill-flat/SKILL.tmpl.md)
- `Complex`: [skill-complex/SKILL.tmpl.md](../templates/skill-complex/SKILL.tmpl.md)

### 4. Package

- `SKILL.md` frontmatter와 패키지 구조는 [Agent Skills Specification](https://agentskills.io/specification)을 기본으로 따른다.
- 대상 프로바이더가 확장 필드를 요구하거나 지원하면 해당 프로바이더의 공식 스키마에 따라 필요한 필드를 추가로 따른다.
- 실행에 필요한 파일만 패키지에 둔다.
- 패키지 안의 파일은 상대 경로로 참조한다.
- 호출 조건은 `description`에만 적는다.
- 자연어 지침에서 특정 스크립트 실행 도구를 고정하지 않는다. 반복 기계 작업은 대상 환경의 도구로 독립 실행할 수 있는 단일 스크립트로 작성해 `scripts/`에 둔다.
- 다른 family의 자산에는 의존하지 않는다. 의존을 피하기 어렵다면 외부 의존과 필요한 부분 포함 중 더 단순한 쪽을 고르고, 필수 선행 Skill과 런타임 전제는 `compatibility`에 적는다.

## Complex Skills

실행 흐름에 맞는 구조를 고른다.

| Pattern | Structure |
| --- | --- |
| `Router` | 공통 원칙과 경계만 `SKILL.md`에 두고, 대상 유형·요청 행동에 맞는 플레이북만 `## References`에서 선택 로드 |
| `Branching Playbook` | `SKILL.md`에 분기 판별, 조건부 로드, 분기별 행동, 종료를 순서대로 적고 각 분기에서 필요한 자료나 동적 조회만 호출 |

- 하위 자료를 열기 전에 요청·대상·상태로 분기를 확정한다.
- 현재 분기 판단에 필요한 맥락만 해당 단계에서 로드한다(`Progressive Disclosure`).
- 각 하위 링크와 조회 명령에 진입 조건과 생략 조건을 적는다.
- 분기가 단순하고 기준이 안정적이면 정적 `references/` 파일이나 필요한 섹션만 읽는다.
- 조건 조합이 많거나 환경·입력·상태에 따라 맥락이 달라지면 CLI(`--help`, 상태·스키마·카탈로그 조회)나 필터 스크립트로 필요한 부분만 동적 조회한다.
- 각 분기에 로드한 정보의 용도, 필수 자료 부재 시 대안·보류 조건, 종료 결과를 적는다.
- 상위 층(`description`, `SKILL.md`)과 하위 층(`references/`)에 같은 내용을 반복하지 않는다.
- 범위를 좁히지 않는 경유 문서와 연쇄 링크를 제거한다.

## Diagnosis and Correction

- 기존 Skill을 교정할 때는 실패한 사례에서 일회성 조건과 계속 적용할 요구를 먼저 구분한다.
- 요청에서 실제 행동까지 근거를 추적해 기대와 처음 어긋난 지점을 찾는다(`description` 선택·제외 조건, 하위 자료 로드 시점, 분기별 종료 조건 확인).
- 올바른 지침이 있는데도 오동작했다면 경고를 추가하기 전에 다른 행동을 유도한 진입점, 기본값, 예제를 고친다.
