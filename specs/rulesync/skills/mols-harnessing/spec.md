# Mols Harnessing Spec

[PRD](prd.md)의 요구사항을 만족하기 위한 `mols-harnessing`의 수용 사례, 점진적 공개 구조, 행동 흐름, 인접 스킬 경계를 정의한다.

## Acceptance Examples

- 언어 특성과 무관한 후보 발굴 (`Given` 코드베이스에서 에이전트가 반복 위반하거나 수동 마찰이 큰 하네싱 후보를 찾아달라는 요청): `When` `SKILL.md` + `references/discover.md`만 로드하고 나머지 활동·언어 자료는 생략 → `Then` 휴리스틱과 안티패턴 단서를 실제 계약·동작에 대조해 확인된 문제·예방 기회·미검증 가설을 구분한 후보만 보고하고, 설계 확정이나 코드·하네스 수정 없이 종료한다.
- 배포물 검사 공백 발굴 (`Given` Python 소스 트리에서만 import를 검사할 때 놓치는 하네싱 후보를 찾아달라는 요청): `When` `SKILL.md` + `references/discover.md` + `references/python.md`만 로드 → `Then` 소스 트리와 설치된 배포물의 import 성공 여부를 구분해 후보와 근거만 보고한다. 설계나 구현으로 확대하지 않는다.
- 언어 특성이 걸린 하네스 설계 (`Given` Rust workspace에서 모듈·crate 접근 경계를 강제할 하네스를 구현 없이 설계해달라는 요청): `When` `SKILL.md` + `references/design.md` + `references/rust.md`만 로드하고 나머지 문서는 skip → `Then` 정본 계약, 가시성·crate·lint·compile-fail 검증 조합, workspace/feature/target 분석 범위, 예외·피드백·검증 기준만 제안하고 구현으로 확대하지 않는다.
- 정합성 복구 vs 비용 최적화 분기 (`Given` 디렉터리 이동으로 깨진 아키텍처 검사기 복구 요청 vs 중복 검사와 대체된 자연어 지침 정리 요청): `When` 전자는 `references/maintain.md`만, 후자는 `references/optimize.md`만 선택 로드 → `Then` 전자는 계약·예외 약화 없이 정합성만 복구하고, 후자는 보호 효과와 유일한 정본·재생성 안내를 보존한 채 중복·비용만 감축하고 전후 근거를 대조한다.
- 읽기 전용 하네스 리뷰 (`Given` 기존 또는 제안된 하네스의 실효성·우회·과잉 여부 리뷰 요청): `When` `SKILL.md` + `references/review.md`(및 언어 특성이 판정에 영향을 줄 때만 해당 언어 reference)만 로드 → `Then` 대상을 수정하지 않고 의도된 계약 대비 보호 효과, 작업 부담 변화, 우회·사각지대, 순효용을 평가해 확정 문제와 미검증 위험을 구분해 보고한다.
- 비목표 제외 반례 (`Given` 자연어 Rule/Skill/Subagent 작성 요청이나 제품 도메인 아키텍처 자체를 새로 결정해달라는 요청): `When` `SKILL.md` `Boundaries`의 제외 경계 확인 → `Then` `mols-harnessing` 범위를 넘기지 않고 전문 스킬(`mols-agent-asset`, `mols-architecture`) 영역으로 구분한다.

## Behavior Flow

`SKILL.md`는 공통 원칙, 메커니즘·강제 모드 선택 및 검증 기준, 공통 경계, `References` 라우터만 소유하며, 요청된 활동(`discover`, `design`, `implement`, `maintain`, `optimize`, `review`)과 언어별 분석 특성(`python`, `rust`)에 해당하는 문서만 점진적으로 로드한다.

```mermaid
flowchart TD
    A["하네싱 요청 (SKILL.md 공통 원칙·메커니즘·모드·경계 로드)"] --> B{"요청 활동 판별"}
    B -- "후보 발굴" --> D1["references/discover.md 로드 (read-only 후보·근거 보고)"]
    B -- "설계" --> D2["references/design.md 로드 (read-only 메커니즘·범위·검증 설계)"]
    B -- "구현" --> D3["references/implement.md 로드 (승인 범위 내 최소 변경 구현·검증)"]
    B -- "정합성 복구" --> D4["references/maintain.md 로드 (계약 약화 없이 드리프트·검사기 복구)"]
    B -- "비용 최적화" --> D5["references/optimize.md 로드 (보호 유지하며 중복·대체 지침 정리)"]
    B -- "리뷰" --> D6["references/review.md 로드 (read-only 보호 효과·우회·순효용 평가)"]
    D1 --> L{"메커니즘 선택이나 검사 범위에 영향을 주는 언어는?"}
    D2 --> L
    D3 --> L
    D4 --> L
    D5 --> L
    D6 --> L
    L -- "Python" --> P["references/python.md 추가 로드"]
    L -- "Rust" --> R["references/rust.md 추가 로드"]
    L -- "해당 없음 · 언어 자료 생략" --> S["활동별 종료 조건에 따라 완료"]
    P --> S
    R --> S
```

## Structure and Boundaries

| File / Sibling | Role | Mutation | Load Timing |
| --- | --- | --- | --- |
| `SKILL.md` | 공통 하네싱 원칙, 메커니즘·강제 모드 표, 공통 경계, `References` 라우터 | 별도 권한 부여 없음 | `mols-harnessing` 선택 시 상시 |
| `references/discover.md` | 탐색 휴리스틱, 에이전트 안티패턴 단서 표, 후보 발굴·우선순위화 절차 | 변경 없음 | 하네싱 후보 발굴 시에만 |
| `references/design.md` | 정본·메커니즘 조합·분석 범위·배치·예외/Ratchet·생성·검증 설계 기준 | 변경 없음 | 하네스 설계 시에만 |
| `references/implement.md` | 기본 기능 재사용, 진입점 연결, 조치 가능한 진단, 대표 사례 검증 절차 | 승인된 범위 | 합의된 하네스 구현 시에만 |
| `references/maintain.md` | 계약·구현·결함 원인 분리, 계약 약화 없는 정합성 복구 및 재검증 절차 | 승인된 범위 | 기존 하네스 정합성 복구 시에만 |
| `references/optimize.md` | 중복·과잉 제약 감축, 대체된 자연어 지침의 안전한 정리, 전후 비용 대조 절차 | 승인된 범위 | 기존 하네스 비용 최적화 시에만 |
| `references/review.md` | 설계안/구현 구분, 보호 효과·우회·작업 부담·과잉 하네싱 읽기 전용 평가 절차 | 변경 없음 | 하네스 리뷰 시에만 |
| `references/python.md` / `rust.md` | Python·Rust 언어별 정적 분석·가시성·런타임·빌드 범위 고려사항 | 변경 없음 | 해당 언어 특성이 선택·범위에 영향을 줄 때만 |
| `mols-agent-asset` | 자연어 자산과 기계적 하네스 간 배치 판단, Rule·Skill·Subagent 설계·리뷰 | 해당 스킬 기준 | 자연어 에이전트 자산 작업 시 |
| `mols-architecture` / `mols-test-coding` / `mols-code-review` | 제품 아키텍처 설계·리팩토링 / 테스트 코드 설계·구현·검증 / 일반 코드 리뷰 | 해당 스킬 기준 | 해당 전문 작업 수행 시 |
