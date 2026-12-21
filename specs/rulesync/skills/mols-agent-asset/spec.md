# Mols Agent Asset Spec

[PRD](prd.md)의 요구사항을 만족하기 위한 `mols-agent-asset`의 수용 사례, 점진적 공개 구조, 행동 흐름, 인접 스킬 경계를 정의한다.

## Acceptance Examples

### Design

- **단순 Skill 작성** — 개발 문서를 운영하지 않는 저장소에서 분기 없는 절차를 요청하면 사례 쌍만 정하고 `Flat Playbook` 형태의 `SKILL.md`만 만든다.
- **복합 Skill 작성** — 개발 문서 정책이나 지정된 임시 경로가 없고 `.local/`이 Git에서 무시되면 `.local/<asset-name>/eval.yaml`에 계약을 정리한다. 무시되지 않으면 설정을 바꾸지 않고 허용된 다른 임시 경로나 답변을 쓴다.
- **설계안만 요청** — 파일 저장 요청이 없으면 복합 자산도 계약·행동 설계, 유형 배분, 경계, 대안과 미결 사항을 답변에만 담는다. 임시 파일도 만들지 않는다.
- **분기별 로드** — 정상 분기에서만 템플릿을 읽고 전제 누락 시 즉시 멈추는 Skill이라면 정상 사례의 `load`와 중단 사례의 `skip`에 해당 경로가 있어야 한다.

### Review

- **외부 자산** — 대응 문서도 문서 의무도 없으면 `dev-docs.md`를 건너뛴다. 내부 문체·구조 관행을 강제하지 않는다. 필수 문서만 빠졌다면 정책을 근거로 누락을 보고한다.
- **문서 단독 리뷰** — 설계 문서를 검토할 때 문서 자체의 모순과 자산과의 불일치를 구분한다. 외부 실행 설정의 `providers`나 자체 메타데이터만으로 결함을 판정하지 않는다.
- **불확실한 결과** — 기존 Eval이 가설을 입증하거나 반증하지 못하면 근거에 맞는 등급을 유지하고 검증 한계를 밝힌다.

### Refinement and Restructuring

- **다듬기** — 지침과 `description`을 다듬을 때 규칙 충돌이나 불필요한 경유 링크를 발견해도 동의 없이 우선순위나 링크를 바꾸지 않는다. 편집 마무리 중이라면 남은 문제로 보고한다.
- **재구조화** — 동작을 보존하며 섹션을 하위 파일로 옮길 때는 `transformation.md`를 건너뛴다. 이동 전후 같은 사례로 호출 경로와 필요한 지침의 로드 시점을 대조한다.
- **제외** — 일반 문장이나 지침의 표현만 단순화하거나 `description` 길이만 검사하면 각각 `mols-stl`, `mols-blurb` 영역으로 구분한다.

### Transformation

- **요청 범위** — 같은 두 Skill에 대해 결함 보고만 요청하면 `review.md`로 검증해 제안 없이 보고한다. 통합 타당성만 물으면 `transformation.md`로 판단해 편집 없이 근거와 권장안을 제시한다. 통합 실행을 요청하면 정본과 참조를 갱신하고 전후 동작을 대조한다. 세 경우 모두 `skill.md`를 읽는다.
- **통합과 분리** — 한 요청에서 여러 테스트 레벨을 조합해야 하면 공통 Skill에서 필요한 레벨만 로드한다. 자산 작성과 무관하게 호출하는 범용 문구 작성 기능은 독립 Skill로 선택할 수 있어야 한다.
- **구조 변경과 튜닝** — Skill 선택은 맞지만 특정 분기의 자료를 매번 읽으면 자료 배치와 로드 조건을 조정한다. 다른 Skill이 먼저 선택되면 호출 전에 보이는 선택 신호부터 점검한다.
- **Rule 통합 반례** — 전역 규칙과 하위 예외를 합친 뒤 일반 경로에서는 같은 결과가 나와도 예외 경로에서 허용된 작업이 차단되면 통합안을 기각한다.
- **Subagent 통합 반례** — 구현자의 쓰기 권한이 검토자에게도 부여되고 런타임에서 이를 차단할 수 없으면 두 역할의 통합을 기각한다.
- **유형 전환** — 전역 Rule의 작업별 절차를 Skill로 옮길 때 `rule.md`와 `skill.md`를 함께 읽고 상시 불변식은 전역에 유지한다.
- **폐기** — 기존 Skill의 책임을 대체 Skill이 모두 충족해도 기존 이름을 직접 호출하는 작업을 함께 전환할 수 없으면 폐기를 보류한다.

## Behavior Flow

[진입 문서](../../../../src/rulesync/skills/mols-agent-asset/SKILL.md)에서 요청한 결과와 대상 유형으로 자료를 선택한다. 편집을 이어서 수행하면 최초 플레이북이 최종 검증을 맡는다.

```mermaid
flowchart TD
    A{"요청한 결과"} -->|읽기 전용 리뷰| R["필수 문서 누락 확인 · 대응 문서와 자산 대조"]
    R --> R1["근거별 판정과 한계 보고"]
    A -->|신규 설계·작성| D{"기존 수단으로 해결 가능한가?"}
    D -->|기계적 수단| Z["해당 수단에 위임"]
    D -->|기존 자산| T["개편 방식과 호출자 영향 판단"]
    D -->|아니오| C["행동 계약과 유형·구조 설계"]
    A -->|개편| T
    C --> G{"구현 또는 변경 요청과 타당한 방안이 있는가?"}
    T --> G
    G -->|아니오| H["판단 근거와 대안 보고"]
    G -->|예| E["정본과 참조 갱신"]
    A -->|재구조화| S["섹션·하위 자료 재배치와 참조 갱신"]
    E --> F{"다듬기가 필요한가?"}
    S --> F
    A -->|다듬기| P["동작·구조·링크를 보존하며 표현 정리"]
    F -->|예| P
    F -->|아니오| V["최종본 검증과 사례 대조"]
    P --> V
```

## Structure and Boundaries

| File / Sibling | Role | Load Timing |
| --- | --- | --- |
| `SKILL.md` | 유형 선택, 공통 원칙·경계, 편집 검증, 자료 선택 | 자산 작업 진입 시 |
| `references/rule.md` | 적용 범위와 예외, 중복 정리 | Rule 설계·작성·개편·재구조화·리뷰 |
| `references/skill.md` | 선택·분기, 구조, 패키징, 교정 | Skill 설계·작성·개편·재구조화·리뷰 |
| `references/subagent.md` | 격리·권한, 인계, 병렬 조정 | Subagent 설계·작성·개편·재구조화·리뷰 |
| `references/playbooks/design.md` | 행동 계약과 책임 배분, 설계 전용 종료 조건 | 신규 설계·작성 |
| `references/playbooks/transformation.md` | 개편 방식, 호출자 영향, 전후 동작 | 개편 판단·실행 |
| `references/playbooks/restructuring.md` | 섹션·계층, 진입점·하위 자료 배치 | 동작을 보존하는 구조 변경 |
| `references/playbooks/refinement.md` | 문장·선택 문구·가독성·비용 | 단독 또는 편집 후 다듬기 |
| `references/playbooks/review.md` | 사례 추적과 근거별 판정 | 읽기 전용 리뷰 |
| `references/dev-docs.md` | 문서 정책, 임시 경로, 기본 양식, 정합성 | 정책 판단, 문서 작성·갱신·리뷰, 대응 문서 대조 |
| `templates/eval.yaml` | Promptfoo 스키마를 따르는 Skill 계약·행동 설계 문서. 고정 디렉터리 없음 | 기본 양식으로 Skill 계약 작성 |
| `templates/prd.md` | 요구·결정 문서 | 기본 양식으로 요구 정리 |
| `mols-stl`, `mols-blurb` | 지침 문장·용어, 선택 문구·길이 | [Supporting Resources](../../../../src/rulesync/skills/mols-agent-asset/SKILL.md#supporting-resources) 기준에 따라 해당 항목 편집 |
| `mols-text-optimizer`, `caveman-compress` | 추가 표현 정리, 승인된 전보체 압축 | 다듬기의 토큰 절감 조건을 충족할 때만 |
| `mols-documentation`, `mols-documentation-template` | 사람 대상 문서 구조, 재사용 문서 템플릿 | 일반 문서·템플릿 작업 |
