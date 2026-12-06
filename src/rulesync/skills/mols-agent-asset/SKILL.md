---
name: mols-agent-asset
description: >-
  Choose agent-asset types, author Rules, and supply shared cost and description
  references. Handles Rules loaded by global, directory, path, or extension
  scope, and owns family-wide cost-efficiency and description-authoring
  guidance referenced by mols-agent-asset-skill, mols-agent-asset-subagent, and
  mols-agent-asset-review. Do not take over tasks already scoped to Skills,
  Subagents, or asset reviews.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Mols Agent Asset

에이전트용 자산의 유형 선택, Rule 작성·관리, 패밀리 전역 레퍼런스를 담당한다.

## Asset Type Selection

파일 형식보다 로드 방식과 격리·하네싱 필요성으로 자산 유형을 먼저 결정한다. 기존 네이티브 기능이나 적절한 기존 소유자가 있으면 새 자산을 만들지 않는다.

| 유형 | 로드 방식 | 사용 조건 | 담당 |
| --- | --- | --- | --- |
| Rule | 전역·경로·확장자 규칙 | 규칙 기반 상시·범위 적용, 가장 기초적인 불변식 | `mols-agent-asset` |
| Skill | `description` 기반 판단 | 의도별 선택 로드, 동일 컨텍스트 내 점진적 로드 | `mols-agent-asset-skill` |
| Subagent | `description` 기반 판단 | 컨텍스트·모델·추론·권한·범위 분리, 병렬 실행, 기계적 하네싱 | `mols-agent-asset-subagent` |

유형이 Skill이나 Subagent로 확정되었거나 읽기 전용 리뷰 요청이면 이 Skill이 가로채지 않고 해당 전문 멤버에 맡긴다.

## Principles

- 표준·기술 계약과 협업 관행이 개인 관행보다 우선한다. 개인 관행 위반은 낮은 우선순위로 다룬다.
- 성능·정확도를 훼손하지 않는 선에서 토큰·추론·탐색 비용을 줄인다.
- 점진적 공개로 불필요한 컨텍스트 로드와 오염을 막는다.
- 기계적으로 처리할 수 있는 일은 도구·스크립트에 위임하고 자연어 자산을 최소화한다.
- 사람이 효율적으로 검토할 수 있도록 가독성과 가시성을 확보한다.

## References

필요한 판단에 해당하는 레퍼런스만 선택 로드한다. 하위 멤버는 전역 레퍼런스만 참조하며 Rule 전용 레퍼런스를 로드하지 않는다.

| 구분 | 판단 주제 | Reference |
| --- | --- | --- |
| 전역 | 토큰·추론·탐색 비용 최소화, 점진적 공개, 기계적 위임, 인간 가독성 | [Cost Efficiency](references/cost-efficiency.md) |
| 전역 | `description` 작성 기준(첫 문장 100자 이내, 자산 구분 특징) | [Description Authoring](references/description-authoring.md) |
| Rule 전용 | Rule 진입 기준, 문장 작성, 전역·경로 배치, 정본·투영, 안전한 중복 정리 | [Rule Authoring](references/rule-authoring.md) |

## Boundary

- Skill 작성·관리, Subagent 작성·관리, 읽기 전용 자산 리뷰는 각 전문 멤버가 소유한다.
- 런타임 선택률·행동 성능 평가(Eval), 일반 제품 코드·문서 작성, 호스트 설치·동기화 도구 구현은 범위 밖이다.
- 빠르게 변하는 벤더별 스키마·필드 정본은 복제하지 않고 결과에 영향을 줄 때 공식 출처를 확인한다.
