---
name: mols-agent-asset
description: >-
  Design, write, transform, restructure, refine, or review agent Rules, Skills,
  and Subagents. Choose asset types and maintain or review their development
  docs. Excludes mechanical harnesses, standalone prose or
  instruction simplification, routing blurb edits or length checks alone,
  general human documentation or templates, and standalone eval suites.
compatibility: >-
  Optionally references mols-stl, mols-blurb, mols-documentation,
  mols-mermaid-diagram, mols-mermaid-chart, mols-text-optimizer, and
  caveman-compress when available; none are required. Uses mols-mermaid-diagram
  and mols-mermaid-chart only when diagrams or charts are needed, and
  caveman-compress only on explicit request for aggressive compression.
targets: ["*"]
---

기계적 수단으로 해결할 수 없는 요구만 자연어 자산으로 만든다. 적합한 기존 소유자가 있으면 새 자산을 만들지 않는다.

| Type | Trigger & Load | When to Use |
| --- | --- | --- |
| Rule | 전역 또는 `glob`으로 자동 적용 | 작업 의도와 무관하게 지켜야 할 불변식과 안전 경계 |
| Skill | 현재 대화에서 `description`으로 선택 | 맥락을 공유하거나 격리가 불필요한 기준·절차·분기 |
| Subagent | `description`으로 선택하거나 명시적으로 위임 | 런타임에서 권한·맥락·모델을 격리하거나 병렬 실행할 이득이 비용보다 클 때 |

## Principles

- 구문·형식·링크·타입·스키마·회귀 검사는 린터와 CI에 맡긴다.
- 공통 실행 차단은 런타임 권한, 샌드박스, 훅으로 강제한다.
- 반복되는 기계 작업은 스크립트로 처리한다.
- 지침을 추가하기 전에 에이전트가 다르게 판단·실행할 조건과 기대 행동을 정한다.
- SBE/BDD 적용 사례와 제외·경계 반례로 규칙을 도출하고 검증한다(`Given` 맥락·입력 → `When` 선택·로드·행동 → `Then` 관측 결과).
- 구체 사례는 판정 기준으로만 쓰고, 배포 본문에는 과적합되지 않는 최소 일반 규칙만 남긴다.
- 미결정 사항, 가정, 미확인 조건은 추측으로 메우지 않고 명시한다.
- 복잡도와 실패 위험에 비례해 구조·명세·검증의 엄밀성을 조절한다.
- 지워도 구체적인 실패나 오동작이 떠오르지 않는 문장은 삭제한다.
- 규칙과 예외는 같은 위치에 둔다.
- 자산 목적에 맞는 언어를 사용한다. 조건과 행동을 간결하고 명확하게 쓴다.

## Anti-Patterns

- LLM이 이미 아는 표준 지식, 일회성 지시, 쉽게 낡는 파일 목록·줄 번호를 넣지 않는다.
- 빠르게 변하는 벤더별 스키마·필드명·선택자 상속 동작을 복제하거나 보편적으로 가정하지 않는다. 결과에 영향을 주면 공식 출처를 확인한다.
- 비용 절감을 이유로 안전·권한 경계나 의도된 예외를 삭제하지 않는다.

## Boundaries

- 결함이나 역할 적합성 판정만 요청받으면 읽기 전용 리뷰로 진행한다.
- 설계안이나 개편 방안만 요청받으면 별도 저장 요청이 없는 한 답변에만 정리한다.
- 기존 자산은 변경 실행을 요청받았을 때만 편집한다. 편집 정본만 수정하고 생성·투영된 사본은 직접 수정하지 않는다.
- 단독 문장·어휘 단순화, 단독 라우팅 문구 작성·길이 검증, 일반 사람 대상 문서·범용 문서 템플릿 설계, 독립 Eval 스위트 구축은 다루지 않는다.

## Supporting Resources

항목별로 프로젝트 지침·문서·도구를 먼저 확인한다. 해당 판단에 필요한 기준이 부족하면 현재 환경에서 부족한 부분만 찾는다. 그래도 없으면 이 자산의 기준을 따른다.

- 지침 문장을 쓰거나 고칠 때는 문장·용어 기준을 적용한다(`mols-stl` 등).
- 선택·라우팅 문구를 쓰거나 고칠 때는 선택·제외 조건과 길이 기준을 확인한다(`mols-blurb` 등).

## Edit Verification

- 편집 전에 사례별 기대 결과를 정한다. 기존 자산은 현재 결과와 의도한 차이도 기록한다.
- 여러 플레이북을 이어 쓸 때는 첫 플레이북으로 돌아와 최종본을 한 번만 검증한다.
- 저장소의 포맷·검증 도구(`rumdl`, `biome`, `rulesync` 등)를 적용하고 최종본에 같은 사례를 대입한다.
- 선택, 로드·생략, 행동, 안전 경계, 종료 결과를 대조해 회귀를 찾는다. 정적 추론과 실제 실행 결과를 구분해 보고한다.

## References

현재 작업과 대상 유형에 해당하는 자료만 읽고 나머지는 건너뛴다. 유형을 전환할 때는 양쪽 기준을 적용한다. 다듬기나 문서 자체 검토만 할 때는 유형별 자료를 생략한다.

| Reference | Load When |
| --- | --- |
| [Rule](references/rule.md) | Rule 설계·작성·개편·재구조화·리뷰 |
| [Skill](references/skill.md) | Skill 설계·작성·개편·재구조화·리뷰 |
| [Subagent](references/subagent.md) | Subagent 설계·작성·개편·재구조화·리뷰 |
| [Design](references/playbooks/design.md) | 신규 자산 설계 또는 작성 |
| [Transformation](references/playbooks/transformation.md) | 기존 자산의 통합·분리·유형 전환·폐기·범위 변경이나 오동작 교정 판단·실행 |
| [Restructuring](references/playbooks/restructuring.md) | 동작·범위·유형을 유지하며 섹션·계층·하위 파일·링크 재배치 |
| [Refinement](references/playbooks/refinement.md) | 동작·구조·링크를 유지하며 지침·`description`·가독성·비용 다듬기 |
| [Review](references/playbooks/review.md) | 자산이나 개발 문서의 결함·역할 적합성 검증 |
| [Development Docs](references/dev-docs.md) | 개발 문서 정책 확인, 문서 작성·갱신·리뷰, 개편·재구조화·리뷰 시 대응 문서 대조 |
