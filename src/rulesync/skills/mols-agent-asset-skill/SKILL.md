---
name: mols-agent-asset-skill
description: >-
  Author and maintain Agent Skills loaded by description in the same context.
  Focuses on three-layer progressive loading, context-pollution control, bundled
  references and scripts, minimal deployable packaging, and consumer
  portability. Uses mols-agent-asset for shared cost and description references.
  Do not use for Rules, Subagents, or read-only asset reviews.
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

`description` 기반 판단으로 동일 컨텍스트에 로드되는 Agent Skill(`SKILL.md`, `references/`, `scripts/`, 동봉 자산)을 작성·개선한다.

## Fit Check

작업 전 대상이 Skill에 적합한지 확인한다.

- 전역·경로·확장자 규칙으로 자동 로드해야 하거나 항상 지켜야 하는 안전·권한 불변식이면 Rule(`mols-agent-asset`)로 분리한다.
- 컨텍스트 분리, 모델·추론 수준 분리, 권한·작업 범위 분리, 병렬 실행이나 기계적 하네싱이 필요하면 Subagent(`mols-agent-asset-subagent`)로 분리한다.
- 기존 소유자가 적합하면 새 Skill을 만들기보다 기존 Skill을 확장한다.

## Workflow

1. 적용되는 대상 프로젝트 규칙과 인접 기존 Skill을 먼저 확인한다.
2. 변경 전 쓰기 범위와 보존할 기존 동작을 확정한다.
3. 필요한 조건부 레퍼런스와 `mols-agent-asset` 전역 레퍼런스를 선택 로드해 작성·개선한다.
4. 변경 후 `description` 첫 문장(100자 이내), 점진적 로딩 경로, 패키지 내부 링크와 소비자 이식성을 확인한다.

## References

필요한 판단에 해당하는 레퍼런스만 읽는다.

| 판단 주제 | Reference |
| --- | --- |
| 3단계 점진적 로딩(`description` → `SKILL.md` → 세부 자산), 컨텍스트 오염 방지 | [Progressive Loading](references/progressive-loading.md) |
| 최소 완결 패키지, 스크립트 위임, 변형·옵션, 소비자 이식성, 원본·대상 분리 | [Packaging](references/packaging.md) |

- 전역 참조(`mols-agent-asset`): 토큰·추론·탐색 비용 최적화(`cost-efficiency`), `description` 작성 기준(`description-authoring`)은 패밀리 공통 기반 `mols-agent-asset`을 정본으로 참조한다.

## Boundary

- Rule 작성·정리, Subagent 설계·관리, 읽기 전용 자산 리뷰는 다루지 않는다.
- 런타임 선택률·행동 성능 평가(Eval), 호스트 설치·동기화 도구, 패키징 프레임워크 구현은 범위 밖이다.
- 대상과 무관한 인접 Skill을 함께 정규화하지 않는다.
