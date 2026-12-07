---
name: mols-agent-asset-skill
description: >-
  Design and author effective Agent Skills loaded by description in the same
  context. Focuses on skill activation fit, freedom calibration, playbook vs
  guidance execution structure, failure and high-cost gating, and minimal
  portable packaging. Uses mols-agent-asset for shared writing, cost,
  description, and progressive-loading standards. Do not use for Rules,
  Subagents, or read-only asset reviews.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Mols Agent Asset Skill

## Goal

동일 컨텍스트에서 `description`으로 선택 로드되는 Agent Skill을, 형식만 갖춘 문서가 아니라 에이전트가 실제 작업에서 정확하고 효율적으로 수행하는 고신호 자산으로 설계·작성·개선한다.

## Principles

- 작업의 취약성과 맥락 의존도에 맞게 자유도를 보정한다. 결정론적·취약한 단계는 스크립트·게이트로 고정하고, 맥락 의존적 판단은 목표·원칙·경계로 열어둔다.
- 실패·부재·미실행을 숨기지 않으며, 고비용·비가역 작업은 기존 검증 기록 재사용을 우선하고 안전한 환경·따를 기준·사용자의 명시적 지시와 허가가 명확할 때만 수행되게 설계한다.
- 공통 지침·문장·섹션 작성, 비용 최적화, `description`, 점진적 로딩 기준은 `mols-agent-asset`을 정본으로 따른다.

## Boundaries

- Rule 작성·정리(`mols-agent-asset`), Subagent 설계·관리(`mols-agent-asset-subagent`), 읽기 전용 자산 리뷰(`mols-agent-asset-review`)는 다루지 않는다.
- 대상과 무관한 인접 Skill을 함께 수정하지 않는다.
- 런타임 Eval 스위트나 호스트 설치·동기화 도구는 구현하지 않는다.

## Authoring Flow

### Step 1. Fit and Scope

전역·경로 규칙이나 상시 안전 불변식이면 Rule(`mols-agent-asset`)로, 컨텍스트·모델·권한 분리나 병렬 실행·기계적 하네싱이 필요하면 Subagent(`mols-agent-asset-subagent`)로 분리한다. 기존 소유자가 적합하면 새 Skill 대신 기존 Skill을 확장하고, 대상 프로젝트 규칙과 인접 Skill 경계를 먼저 확인한다.

### Step 2. Design Skill Behavior

모델이 기본값으로 실패하는 지점을 기준으로 Skill의 핵심 역할을 정하고, 자유도 보정, 실행 구조(선형 `Playbook` vs 비순차 판단 가이드), 실패 처리와 고비용 게이트를 설계한다. 세부 기준은 [Skill Design](references/skill-design.md)을 참조한다.

### Step 3. Package and Delegate

`description`, 점진적 로딩 배치, 네이티브 도구·동봉 스크립트 위임(특정 런너 비고정), 변형·옵션, 소비자 이식성을 설계한다. 패키지 세부 기준은 [Packaging](references/packaging.md)을 참조한다.

### Step 4. Trim and Self-Check

`mols-agent-asset`의 지침·문장·섹션 기준으로 군더더기·중복·비소유 설명·모호한 표현을 덜어내고, `description` 첫 문장(100자 이내), 내부 모순, 패키지 내부 링크, 인접 Skill 경계 충돌을 확인한다.

## References

필요한 판단에 해당하는 레퍼런스만 선택 로드한다.

- Skill 동작 설계(활성화 가치, 자유도 보정, 실행 구조, 실패·고비용 게이트, 출시 전 점검): [Skill Design](references/skill-design.md)
- 최소 완결 패키지, 스크립트 위임·도구 중립성, 변형·옵션, 소비자 이식성: [Packaging](references/packaging.md)
- 패밀리 전역 참조(`mols-agent-asset`): 공통 지침·문장·섹션 기준(`SKILL.md`), `cost-efficiency`, `description-authoring`, `progressive-loading`
