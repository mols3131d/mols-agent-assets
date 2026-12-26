---
name: mols-agent-asset
description: >-
  Design, author, revise, refine, or review agent Rules, Skills, and Subagents.
  Covers asset types, behavior contracts, structure, instruction quality,
  role fitness, and paired specs. Skip trivial or mechanical edits, using,
  configuring, or syncing existing assets, harnesses, standalone prose or blurb
  edits, general docs or templates, and standalone eval suites.
targets: ["*"]
---

설정·도구·기존 자산으로 충분하면 새 자산을 만들지 않는다.

## Asset Types

- 설계·작성·개편·재구조화·자산 리뷰 — 해당 유형 기준만 적용
- 유형 전환 — 양쪽 기준 읽기
- 다듬기·문서 단독 리뷰 — 유형별 자료 생략

| Type | Trigger & Load | When to Use |
| --- | --- | --- |
| [Rule](references/rule.md) | 전역 또는 `glob` 자동 적용 | 작업 의도와 무관한 불변식·안전 경계 |
| [Skill](references/skill.md) | 현재 대화에서 `description`으로 선택 | 맥락을 공유하거나 격리가 필요 없는 기준·절차·분기 |
| [Subagent](references/subagent.md) | `description`으로 선택 또는 명시적 위임 | 권한·맥락·모델 격리나 병렬 실행의 이득 > 위임 비용 |

## Principles

- 에이전트가 읽을 때 판단·행동에 필요한 내용만 쓴다.
- 런타임이 설정 필드로 처리하는 일은 본문에서 재지시하지 않는다.
- 구문·형식·링크·타입·스키마·회귀 검사는 린터·CI에 맡긴다.
- 공통 실행 차단은 런타임 권한·샌드박스·훅으로 강제한다.
- 기계적 반복 작업은 스크립트로 처리한다.
- SBE/BDD 적용 사례와 제외·경계 반례로 규칙을 도출·검증한다.
  - `Given` 맥락·입력 → `When` 선택·로드·행동 → `Then` 관측 결과
  - 유효한 사례를 재사용하고 부족한 부분만 채운다.
- 사례는 판정에만 쓴다. 배포 본문에는 과적합 없이 최소한의 일반 규칙만 둔다.
- 미결 사항·가정·미확인 조건은 추측 없이 밝힌다.
- 복잡도·실패 위험에 비례해 구조·명세·검증의 엄밀성을 조절한다.
- 판단·행동에 영향이 없는 문장은 뺀다.
- 규칙과 예외는 함께 둔다.
- 자산에 맞는 언어로 쓴다. 조건·행동은 짧고 명확하게 쓴다.

## Anti-Patterns

- LLM이 아는 표준 지식, 일회성 지시, 쉽게 낡는 파일 목록·줄 번호는 뺀다.
- 변동이 잦은 벤더별 스키마·필드명·선택자 상속 동작은 복제·일반화하지 않는다. 결과에 영향이 있으면 공식 출처를 확인한다.
- 비용을 줄여도 안전·권한 경계와 의도한 예외는 지킨다.

## Boundaries

- 결함·역할 적합성 판정만 요청 — 읽기 전용 리뷰
- 설계안·개편 방안만 요청 — 별도 저장 요청이 없으면 답변에만 정리
- 기존 자산은 변경 실행을 요청받을 때만 정본을 편집한다. 생성·투영 사본은 직접 고치지 않는다.
- 단독 작업 제외 — 문장·어휘 단순화, 라우팅 문구 작성·길이 검증
- 범위 밖 — 일반인 대상 문서·범용 문서 템플릿 설계, 독립 Eval 스위트 구축

## Supporting Resources

프로젝트 지침·문서·도구가 우선이다. 부족한 항목만 현재 환경에서 찾고, 없으면 이 자산을 따른다.

- 지침 작성·수정 — 문장·용어 기준 적용(`mols-stl` 등)
- 선택·라우팅 문구 작성·수정 — 선택·제외 조건과 길이 기준 확인(`mols-blurb` 등)

## Edit Verification

- 편집 전 사례별 기대 결과를 정한다. 기존 자산은 현재 결과와 의도한 차이도 기록한다.
- 플레이북 연계 시 첫 플레이북에서 최종본만 한 번 검증한다.
- 저장소 포맷·검증 도구(`rumdl`, `biome`, `rulesync` 등)를 적용한다.
- 같은 사례로 선택·로드·생략·행동·안전 경계·종료 결과를 대조해 회귀를 찾는다.
- 정적 추론과 실행 결과를 구분해 보고한다.

## References

| Reference | Load When |
| --- | --- |
| [Design](references/playbooks/design.md) | 신규 자산 설계·작성 |
| [Transformation](references/playbooks/transformation.md) | 통합·분리·유형 전환·폐기·범위 변경·오동작 교정 판단·실행 |
| [Restructuring](references/playbooks/restructuring.md) | 동작·범위·유형을 유지하며 섹션·계층·하위 파일·링크 재배치 |
| [Refinement](references/playbooks/refinement.md) | 동작·구조·링크를 유지하며 지침·`description`·가독성·비용 다듬기 |
| [Review](references/playbooks/review.md) | 자산·개발 문서 결함·역할 적합성 검증 |
| [Development Docs](references/dev-docs.md) | 정책 확인, 개발 문서 작성·갱신·리뷰, 개편·재구조화·리뷰 시 대응 문서 대조 |
