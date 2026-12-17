---
name: mols-agent-asset
description: Designing, writing, revising, or reviewing Agent Rules, Skills, and Subagents.
targets: ["*"]
---

기계적 harness로 해결할 수 없는 요구만 자연어 자산으로 만든다. 적합한 기존 소유자가 있으면 새 자산을 만들지 않는다.

| Type | Trigger & Load | When to Use |
| --- | --- | --- |
| Rule | 전역(global) 또는 `glob` 결정론적 주입 | 작업 의도와 무관하게 항상 지켜야 하는 기초 불변식과 안전 경계 |
| Skill | 현재 대화 맥락 내 `description` 의미 기반 동적 로드 | 맥락 공유가 필요하거나 격리가 불필요한 기준 주입, 절차, 분기 플레이북 |
| Subagent | 별도 실행 단위의 `description` 또는 명시적 위임 | runtime 설정으로 강제하는 권한·context·model 격리와 병렬 실행(cost 정당화 시) |

## Principles

- 구문·format·link·type·schema·회귀 검사는 `linter`와 `CI`에 위임한다.
- 공통 실행 차단은 `runtime 권한`, `sandbox`, `hook`에 위임한다.
- 반복되는 기계 작업은 `scripts/`에 위임한다.
- 지침을 추가하기 전에 어떤 조건에서 에이전트가 무엇을 다르게 판단하거나 실행해야 하는지 정한다. 그 조건과 기대 행동을 지침에 명시한다.
- SBE(Specification by Example) / BDD 방식으로 구체적 적용 사례와 제외·경계 반례(`Given` 맥락·입력 → `When` 선택·로드·action → `Then` 관측 가능한 종료 결과)를 먼저 세워 규칙을 도출하고 검증한다.
- 구체 사례는 설계·개편·리뷰 판정 기준으로만 쓰고, 배포 자산 본문에는 특정 예시·숫자에 과적합되지 않는 최소한의 일반 규칙만 남긴다.
- 미결정 사항, 가정, 미확인 조건은 추측으로 메우지 않고 명시한다.
- 복잡도와 실패 위험에 비례해 구조·명세·검증의 엄밀성을 조절한다.
- 지워도 구체적인 실패나 오동작이 떠오르지 않는 문장은 삭제한다.
- 규칙과 예외는 같은 위치에 둔다.
- 자산 목적에 맞는 언어를 유지하되, STL(Simplified Technical Language) 스타일로 한 문장에 하나의 지시만 간결하게 적는다.
- 문서 전체에서 일관된 단일 의미 term과 명확한 조건·action 표현을 쓴다.
- 추상 구호, 은유, 군더더기, 장식용 강조 대신 검증 가능한 구체적 표현을 쓴다.

## Boundaries

- 요청한 결과로 리뷰와 개편을 구분한다. 결함·역할 적합성 판정만 요청하면 편집·개선 제안 없이 보고한다. 개편 타당성이나 대안만 요청하면 근거·권장안·제약을 제시하고 멈춘다.
- 단독 문장·어휘 단순화, 단독 라우팅 문구·길이 검증, 일반 사람 대상 문서·범용 문서 템플릿 설계, 독립 Eval 스위트 구축은 다루지 않는다.
- LLM이 이미 아는 표준 지식, 일회성 지시, 쉽게 낡는 file 목록과 line 번호는 넣지 않는다.
- 생성·투영된 파생 사본은 직접 수정하지 않는다. 편집 정본만 수정한다.
- 빠르게 변하는 vendor별 schema, field명, 선택자 상속 동작은 복제하거나 보편 규칙으로 가정하지 않는다. 결과에 영향을 줄 때 공식 출처를 확인한다.
- cost 절감을 이유로 필수 안전·권한 경계나 의도된 예외를 삭제하지 않는다.

## Supporting Resources

아래 항목을 쓰거나 고치기 전에 프로젝트의 작성 지침과 관련 문서·도구에서 기준을 찾는다. 프로젝트에 없는 기준은 현재 환경의 스킬·문서·도구에서 찾는다. 제목이나 설명이 작업과 맞는 자료에서 필요한 부분만 읽는다. 필요한 기준을 찾으면 탐색을 끝낸다. 적용할 기준을 찾지 못하면 이 자산의 기준을 따른다.

- 새로 쓰거나 고치는 지침 문장에 문장·용어 기준을 적용한다 (`mols-stl` 등).
- `description` 등 선택·라우팅 문구를 쓰거나 고칠 때는 선택·제외 조건을 명시한다 (`mols-blurb` 등).
- 선택·라우팅 문구에 길이 제한이 있으면 프로젝트 검증 도구로 최종 문구를 검사한다. 검증 도구가 없으면 제한에 쓰인 단위로 길이를 잰다. 길이가 제한을 벗어나면 문구를 수정한다. 수정한 문구의 길이를 다시 검사한다.
- Rulesync로 배포하는 자산을 쓰거나 고칠 때는 원본 형식과 생성 대상의 제약에 맞춰 편집한다 (`rulesync` 등).

## References

대상 유형과 요청한 작업에 해당하는 자료만 읽는다. 유형을 전환할 때는 기존 유형과 전환할 유형의 기준을 함께 확인한다.

- [Rule Design and Deduplication](references/rule.md): Rule 설계·개편·리뷰에만 적용한다. Skill·Subagent만 다루면 건너뛴다.
- [Skill Design](references/skill.md): Skill 설계·개편·리뷰에만 적용한다. Rule·Subagent만 다루면 건너뛴다.
- [Subagent Design](references/subagent.md): Subagent 설계·개편·리뷰에만 적용한다. Rule·Skill만 다루면 건너뛴다.
- [Asset Transformation](references/transformation.md): 기존 자산의 개편 방안을 판단하거나 실행할 때 읽는다. 신규 작성이나 결함·역할 적합성 판정만 요청하면 건너뛴다.
- [Review Playbook](references/review.md): 자산이나 개발 문서의 결함·역할 적합성을 검증할 때 읽는다. 설계·개편만 요청하면 건너뛴다.
- [Development Docs](references/dev-docs.md): 대상 환경의 정책이나 명시적 요청으로 개발 문서를 작성·갱신하거나, 대응 개발 문서가 존재하는 대상을 리뷰할 때만 읽는다. 개발 문서를 쓰지 않거나 불필요하면 skip한다.
