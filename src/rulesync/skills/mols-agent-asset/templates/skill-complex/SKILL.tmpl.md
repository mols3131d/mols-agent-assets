---
name: <skill-name>
description: >-
  <What this skill does and when to select it, in consumer wording.
  Include clear exclusion boundaries against adjacent candidates.
  Do not include internal workflow steps, categories, or paths.>
license: "<Optional: License name or bundled license file path; omit if unused>"
compatibility: >-
  <Optional: Environment/runtime requirements, required tools, or prerequisite/optional companion skills (max 500 chars); omit if unused>
metadata:
  version: "<Optional: Omit by default; if needed, prefer CalVer YYYY-MM-MICRO and use SemVer only when better suited; do not bump on minor commits>"
---

< Complex Skill 템플릿. 실행 중 대상·행동·상태에 따라 맥락이나 행동이 달라질 때(Router 또는 Branching Playbook) 사용한다. 아래 섹션 구성은 참고용이며 강제하지 않는다. 스킬 목적에 필요한 섹션만 남기고 불필요한 섹션은 생략하거나 자유롭게 재구성한다. 사용하지 않는 선택 frontmatter 필드는 제거하고, 대상 프로바이더 확장 필드가 필요하면 공식 스키마에 따라 추가한다. 완성 시 이 안내와 모든 < ... > 안내를 제거한다. >

## Scope

< Optional: 모든 분기에 공통 적용되는 대상·사전 조건·허용 범위를 별도로 명시해야 할 때만 둔다. 없으면 생략한다. >

- < 모든 분기에 공통으로 적용되는 대상, 사전 조건, 허용 범위 >

## Out of Scope

< Optional: 모든 분기에 공통 적용되는 제외·금지·안전 경계를 별도로 분리해야 할 때만 둔다. 없으면 생략한다. >

- < 적용 제외 대상과 인접 자산·기계적 수단에 넘길 경계 >
- < 모든 분기에 공통 적용되는 금지 행동, 권한·안전 경계, 전제 누락·모호함 시 보류·에스컬레이션 조건 >

## Principles

< Optional: 모든 분기에 공통으로 적용되는 최소 원칙만 둔다. 하위 자료와 내용을 반복하지 않는다. >

- < 모든 분기에서 지켜야 할 핵심 원칙과 예외 >

## Anti-Patterns

< Optional: 모든 분기에서 피해야 할 공통 실패 패턴이 있을 때만 둔다. 없으면 생략한다. >

- < 피해야 할 잘못된 판단·로드·실행 패턴과 그 이유 >

## Workflow

< Optional: Branching Playbook 패턴일 때 둔다. Router 패턴이면 이 섹션을 생략하고 아래 References에서 대상·작업별 플레이북을 직접 선택 로드한다. >

### 1. Classify & Route

< 하위 자료를 열기 전에 요청·대상·상태로 분기를 확정하는 기준을 적는다. >

| Condition | Branch / Resource | Action |
| --- | --- | --- |
| < 분기 판별 조건 > | < 읽을 하위 자료 또는 동적 조회 > | < 해당 분기에서 수행할 핵심 행동 또는 조기 종료 > |

### 2. Branch Execution

- < 확정한 분기에 필요한 자료나 동적 조회(CLI `--help`, 상태·스키마 조회, 필터 스크립트)만 호출한다. >
- < 로드한 정보의 용도와 필수 자료 부재 시 대안·보류 조건을 명시한다. >

### 3. Verify & Finish

- < 최종 결과 검증, 회귀·계약 대조, 종료 조건과 보고 형식을 명시한다. >

## References

< 현재 분기에 해당하는 자료만 읽고 나머지는 건너뛰는 규칙을 명시한다. 하위 파일과 같은 내용을 SKILL.md에 반복하지 않는다. 패키지 안의 파일은 상대 경로로 참조한다. >

| Reference | Load When | Skip When |
| --- | --- | --- |
| `[<Reference Name>](references/<file>.md)` | < 로드할 대상·요청·분기 조건 > | < 생략할 조건 > |

## Scripts

< Optional: 반복 기계 작업이나 동적 조회용 패키지 스크립트가 있을 때만 둔다. 없으면 생략한다. >

- `<scripts/<script-file>>`: < 호출 조건, 생략 조건, 입력·출력. 자연어 지침에서 특정 실행 도구를 고정하지 않는다. >
