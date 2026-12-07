---
name: mols-agent-asset
description: >-
  Choose agent-asset types, judge mechanical harnessing, and author Rules.
  Provides shared agent-asset writing, cost, description, and
  progressive-loading standards referenced by sibling skills, plus scope-based
  Rule authoring. Do not take over tasks already scoped to Skills, Subagents, or
  asset reviews.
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

## Goal

에이전트 자산의 기계적 하네싱 판단, 유형별 소유 결정, 공통 지침·문장·섹션 작성 기준, Rule 자산 작성·관리, 패밀리 전역 레퍼런스를 제공한다.

## Principles

- 표준·기술 계약과 협업 관행이 개인 관행보다 우선하며, 개인 관행 위반은 낮은 우선순위로 다룬다.
- 성능·정확도와 안전 경계를 훼손하지 않는 선에서 토큰·추론·탐색 비용을 줄인다.
- 점진적 공개로 컨텍스트 오염을 막되, 지연 로드 실익이 없는 짧은 지침은 과도하게 쪼개지 않는다.
- 기계적으로 처리할 수 있는 일은 네이티브 도구나 스크립트에 위임해 자연어 자산을 최소화한다.

## Boundaries

- 유형이 확정된 Skill(`mols-agent-asset-skill`), Subagent(`mols-agent-asset-subagent`), 읽기 전용 리뷰(`mols-agent-asset-review`)는 해당 동반 스킬이 설치되어 있으면 가로채지 않고 맡긴다. 동반 스킬이 미설치 상태라면 그 한계를 먼저 밝히고 이 스킬의 공통 작성 기준과 전역 레퍼런스 범위 안에서만 지원한다.
- 런타임 Eval 스위트, 일반 제품 코드·문서 작성, 호스트 설치·동기화 도구 구현은 다루지 않는다.
- 빠르게 변하는 벤더별 스키마·필드 정본은 복제하지 않고 결과에 영향을 줄 때 공식 출처를 확인한다.

## Asset Type Selection

자연어 자산을 만들기 전에 저장소·세션 공통으로 적용할 기계적 하네싱(린터·CI·pre-commit 훅·세션 권한·샌드박스·스크립트)으로 해결할 수 있는지 먼저 확인한다. 자연어 자산이 필요하거나 특정 위임 작업만 별도로 격리·제한해야 하면 로드 방식과 격리 필요성으로 소유 유형을 정하며, 기존 소유자가 적합하면 새 자산을 만들지 않는다.

| 유형 | 로드 방식 | 사용 조건 | 담당(설치 시) |
| --- | --- | --- | --- |
| Rule | 전역·경로·확장자 규칙 | 규칙 기반 상시·범위 적용, 가장 기초적인 불변식 | `mols-agent-asset` |
| Subagent | `description` 기반 판단 | 특정 위임 작업의 컨텍스트·모델·추론·권한 격리, 병렬 실행, 역할별 런타임 하네싱(비용 증가·프로바이더 종속 정당화 시) | `mols-agent-asset-subagent` |
| Skill | `description` 기반 판단 | 격리가 불필요한 동일 컨텍스트 내 의도별 선택 로드 | `mols-agent-asset-skill` |

기계적 하네싱과 자산 유형별 소유 경계의 상세 판단은 [Placement, Harnessing, and Rules](references/placement-and-rules.md)를 참조한다.

## Writing Effective Assets

Rule, Skill, Subagent 본문을 작성·개선할 때 지침·문장·섹션에 공통 적용한다.

### Instructions

- 모델이 이미 아는 일반 상식이나 린터·CI가 강제하는 기계 규칙은 쓰지 않고, 기본값으로 자주 틀리는 판단 기준, 저장소·도메인 고유 계약, 순서 의존성, 필수 금지 경계만 남긴다.
- 삭제 테스트: 문장을 지웠을 때 구체적인 실패나 오동작이 떠오르지 않으면 과잉 지침이므로 삭제한다.
- 모든 것을 설명하려 하지 않는다. 출력 양식, 이모지, 타 영역 전문 절차처럼 이 자산이 소유하지 않는 컨텍스트는 본문에 넣지 않고 대상 저장소의 템플릿·관행·전문 자산에 맡긴다.
- 규칙과 예외를 한 위치에 모아 비국소적 예외를 없애고, `description`·상단 원칙·경계·각 단계 사이에 모순이 없게 맞춘다.

### Sentences

- "잘 작성하라·신중히 검토하라" 같은 추상적 구호 대신 조건(언제), 행동 또는 금지(무엇을), 예외(어디까지)가 분명한 검증 가능한 짧은 문장으로 쓴다.
- 횟수나 범위 제한으로 오인될 구체 숫자 예시(예: `1 → 2`만 적고 종료 조건 생략) 대신 반복 단위와 종료 조건을 직접 서술한다.
- 과도한 한자어 압축, 번역투, 같은 의미의 다른 용어 혼용을 피하고 사람과 에이전트가 한 번에 이해하는 자연스러운 표현을 쓴다.
- 중요하지 않은 단어에 장식용 볼드를 쓰지 않는다.

### Sections

- `Goal`(달성할 결과), `Principles`(판단·우선순위 기준), `Boundaries`(절대 금지·제외 범위)처럼 문서 전체에 걸리는 기준은 상단에 모아 본문 각 항목에서 반복하지 않는다.
- 문서 성격에 맞는 구조(순차 흐름 또는 주제별 기준)를 택해 위에서 아래로 자연스럽게 읽히게 구성한다.
- 단일 파일 안에서 "아래 XXX 참조"를 유발하는 중복 요약표나 형식적인 단일 불릿을 없애고, 표와 다이어그램은 비교·구조 파악에 실질적 이득이 있을 때만 쓴다.
- 한 섹션에는 하나의 책임만 두고 서로 다른 성격의 규칙을 섞지 않는다.

## References

하위 멤버는 이 문서의 `Writing Effective Assets`와 아래 전역 레퍼런스 3종만 참조하며 로컬 레퍼런스는 읽지 않는다.

- [Cost Efficiency](references/cost-efficiency.md) (전역): 토큰·추론·탐색 비용, 도구·런너 중립성, 고비용 실행 게이트를 판단할 때만 읽는다. 단순 문구 다듬기나 Rule 배치만 다룰 때는 건너뛴다.
- [Description Authoring](references/description-authoring.md) (전역): `description`·색인 요약·도구 설명처럼 탐색·소비 판단용 한정 문자열을 작성·검토할 때만 읽는다. 본문만 수정할 때는 건너뛴다.
- [Progressive Loading](references/progressive-loading.md) (전역): 컨텍스트 계층화, 파일 분리·통합, 동적 CLI 분기 로딩, 로드 트리거를 설계할 때만 읽는다. 단일 짧은 문서를 다듬을 때는 건너뛴다.
- [Placement, Harnessing, and Rules](references/placement-and-rules.md) (로컬): 기계적 하네싱 여부, 자산 유형 소유 결정, Rule 배치·정본·중복 정리가 필요할 때만 읽는다. 하위 멤버에서 전역 기준만 참조할 때는 건너뛴다.
