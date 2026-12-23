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

설정·도구·기존 자산으로 해결 가능하면 새 자산 만들지 않는다.

## Asset Types

설계·작성·개편·재구조화·자산 리뷰에는 해당 유형 기준만 적용한다. 유형 전환 시 양쪽 기준 읽는다. 다듬기·문서 단독 검토 시 유형별 자료 생략한다.

| Type | Trigger & Load | When to Use |
| --- | --- | --- |
| [Rule](references/rule.md) | 전역 또는 `glob`으로 자동 적용 | 작업 의도 무관하게 지킬 불변식·안전 경계 |
| [Skill](references/skill.md) | 현재 대화에서 `description`으로 선택 | 맥락 공유 또는 격리 불필요한 기준·절차·분기 |
| [Subagent](references/subagent.md) | `description`으로 선택 또는 명시적 위임 | 권한·맥락·모델 격리나 병렬 실행 이득이 위임 비용보다 클 때 |

## Principles

- 에이전트가 컨텍스트 받는 시점에 판단·행동에 필요한 내용만 쓴다.
- 런타임이 설정 필드로 처리하는 일은 본문에서 재지시하지 않는다.
- 구문·형식·링크·타입·스키마·회귀 검사는 린터·CI에 맡긴다.
- 공통 실행 차단은 런타임 권한·샌드박스·훅으로 강제한다.
- 반복 기계 작업은 스크립트로 처리한다.
- SBE/BDD 적용 사례와 제외·경계 반례로 규칙 도출·검증한다(`Given` 맥락·입력 → `When` 선택·로드·행동 → `Then` 관측 결과). 유효한 기존 사례 재사용하고 부족한 부분만 보완한다.
- 구체 사례는 판정 기준으로만 쓰고 배포 본문에는 과적합 피한 최소 일반 규칙만 남긴다.
- 미결정 사항·가정·미확인 조건은 추측 말고 명시한다.
- 복잡도·실패 위험에 비례해 구조·명세·검증 엄밀성 조절한다.
- 문장 빼도 에이전트 판단·행동 같으면 삭제한다.
- 규칙·예외는 같은 위치에 둔다.
- 자산 목적에 맞는 언어 쓴다. 조건·행동은 간결하고 명확하게 쓴다.

## Anti-Patterns

- LLM이 이미 아는 표준 지식·일회성 지시·쉽게 낡는 파일 목록·줄 번호 넣지 않는다.
- 자주 바뀌는 벤더별 스키마·필드명·선택자 상속 동작 복제하거나 보편적이라 가정하지 않는다. 결과에 영향 주면 공식 출처 확인한다.
- 비용 절감 위해 안전·권한 경계나 의도된 예외 삭제하지 않는다.

## Boundaries

- 결함·역할 적합성 판정만 요청받으면 읽기 전용으로 리뷰한다.
- 설계안·개편 방안만 요청받으면 별도 저장 요청 없는 한 답변에만 정리한다.
- 기존 자산은 변경 실행 요청 시에만 편집한다. 편집 정본만 수정하고 생성·투영된 사본은 직접 수정하지 않는다.
- 단독 문장·어휘 단순화, 단독 라우팅 문구 작성·길이 검증, 일반인 대상 문서·범용 문서 템플릿 설계, 독립 Eval 스위트 구축은 다루지 않는다.

## Supporting Resources

항목별 프로젝트 지침·문서·도구 먼저 확인한다. 판단 기준 부족하면 현재 환경에서 부족한 부분만 찾는다. 그래도 없으면 이 자산 기준 따른다.

- 지침 문장 작성·수정 시 문장·용어 기준 적용한다(`mols-stl` 등).
- 선택·라우팅 문구 작성·수정 시 선택·제외 조건과 길이 기준 확인한다(`mols-blurb` 등).

## Edit Verification

- 편집 전 사례별 기대 결과 정한다. 기존 자산은 현재 결과와 의도한 차이도 기록한다.
- 여러 플레이북 연계 시 첫 플레이북으로 돌아와 최종본 한 번만 검증한다.
- 저장소 포맷·검증 도구(`rumdl`, `biome`, `rulesync` 등) 적용하고 최종본에 같은 사례 대입한다.
- 선택, 로드·생략, 행동, 안전 경계, 종료 결과 대조해 회귀 찾는다. 정적 추론과 실제 실행 결과 구분해 보고한다.

## References

| Reference | Load When |
| --- | --- |
| [Design](references/playbooks/design.md) | 신규 자산 설계·작성 |
| [Transformation](references/playbooks/transformation.md) | 기존 자산 통합·분리·유형 전환·폐기·범위 변경 또는 오동작 교정 판단·실행 |
| [Restructuring](references/playbooks/restructuring.md) | 동작·범위·유형 유지하며 섹션·계층·하위 파일·링크 재배치 |
| [Refinement](references/playbooks/refinement.md) | 동작·구조·링크 유지하며 지침·`description`·가독성·비용 다듬기 |
| [Review](references/playbooks/review.md) | 자산·개발 문서 결함·역할 적합성 검증 |
| [Development Docs](references/dev-docs.md) | 개발 문서 정책 확인, 문서 작성·갱신·리뷰, 개편·재구조화·리뷰 시 대응 문서 대조 |
