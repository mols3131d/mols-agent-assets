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

< Flat Skill 템플릿. 분기 없는 단일 SKILL.md에 사용한다. 사용하지 않는 선택 frontmatter 필드는 제거하고, 대상 프로바이더 확장 필드가 필요하면 공식 스키마에 따라 추가한다. 완성 시 이 안내와 사용하지 않는 선택 섹션, 모든 < ... > 안내를 제거한다. >

< Optional: 원칙·기준·문체만 주입한다면 아래 섹션 제목 없이 규칙 목록만 두고 Steps를 생략할 수 있다. >

## Scope

- < 시작 전에 확인할 사전 조건과 적용 대상·허용 범위 >

## Out of Scope

- < 적용 제외 대상과 조기 종료 조건 >
- < 금지 행동, 안전·권한 경계, 불확실할 때의 보류·에스컬레이션 기준 >

## Principles

< Optional: 판단 기준이나 상시 규칙이 있을 때만 둔다. 없으면 생략한다. 규칙과 예외는 같은 위치에 둔다. >

- < 지워도 구체적인 실패가 떠오르는 핵심 원칙과 예외 >

## Anti-Patterns

< Optional: 자주 발생하거나 치명적인 실패 패턴을 막아야 할 때만 둔다. 없으면 생략한다. >

- < 피해야 할 잘못된 판단·구현 패턴과 그 이유 >

## Steps

< Optional: 분기 없는 단일 목적 절차·반복 판단이 있을 때만 둔다. 없으면 생략한다. >

1. < 입력·대상·상태 확인. 필수 전제가 빠지면 즉시 보류하거나 중단 >
2. < 핵심 판단 또는 실행 단계. 조건·예외·위험은 행동 앞에 명시 >
3. < 결과 검증과 종료 기준. 정적 추론과 실제 실행 결과를 구분해 보고 >

## Scripts

< Optional: 반복 기계 작업을 패키지 내부 스크립트로 처리할 때만 둔다. 없으면 생략한다. >

- `<scripts/<script-file>>`: < 호출 조건, 입력·출력, 용도. 자연어 지침에서 특정 실행 도구를 고정하지 않는다. >
