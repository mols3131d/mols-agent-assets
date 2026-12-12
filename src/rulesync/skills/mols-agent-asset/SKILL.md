---
name: mols-agent-asset
description: >-
  Choose agent-asset types, judge harnessing, and author Rules, Skills, and
  Subagents. Define when to load assets and context and how to act on them.
  Correct asset selection and behavior. Covers instructions, sentences,
  sections, descriptions, progressive loading, cost optimization, Rule scope,
  and Subagent roles and permissions.
  Do not use for read-only asset reviews, eval suites, host sync tooling,
  or general product code.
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

에이전트 자산(Rule, Skill, Subagent)의 기계적 하네싱 판단, 유형 선택, 지침·문장·섹션 작성과 Skill·Rule·Subagent 설계·유지보수를 담당한다.

## Principles

- 표준·기술 계약과 협업 관행이 개인 관행보다 우선하며, 개인 관행 위반은 낮은 우선순위로 다룬다.
- 성능·정확도와 안전 경계를 훼손하지 않는 선에서 토큰·추론·탐색 비용을 줄인다.
- 점진적 공개로 컨텍스트 오염을 막되, 지연 로드 실익이 없는 짧은 지침은 과도하게 쪼개지 않는다.
- 기계적으로 처리할 수 있는 일은 네이티브 도구나 스크립트에 위임해 자연어 자산을 최소화한다.

## Boundaries

- 읽기 전용 자산 리뷰 요청은 가로채지 않는다.
- 빠르게 변하는 벤더별 스키마·필드 정본은 복제하지 않고 결과에 영향을 줄 때 공식 출처를 확인한다.

## Asset Type Selection

자연어 자산을 만들기 전에 저장소·세션 공통으로 적용할 기계적 하네싱(린터·CI·pre-commit 훅·세션 권한·샌드박스·스크립트)으로 해결할 수 있는지 먼저 확인한다. 자연어 자산이 필요하거나 특정 위임 작업만 별도로 격리·제한해야 하면 로드 방식과 격리 필요성으로 소유 유형을 정하며, 기존 소유자가 적합하면 새 자산을 만들지 않는다.

| 유형 | 로드 방식 | 사용 조건 |
| --- | --- | --- |
| Rule | 전역·경로·확장자 규칙 | 규칙 기반 상시·범위 적용, 가장 기초적인 불변식 |
| Subagent | `description` 기반 판단 | 권한·범위·역할 분리, 모델·추론 분리, 병렬 실행, 런타임 하네싱(비용 증가·프로바이더 종속 정당화 시) |
| Skill | `description` 기반 판단 | 현재 맥락을 공유해야 해 격리할 수 없거나 격리가 불필요한, 의미·의도 기반 동적 로드 |

기계적 하네싱과 자산 유형별 소유 경계의 상세 판단은 [Placement, Harnessing, and Rules](references/placement-and-rules.md)를 참조한다.

## Loading and Behavior Scenarios

자산을 설계하거나 개선할 때 대표 요청의 기대 결과와 허용 범위를 먼저 정한다. 비슷한 요청을 비교해 어떤 차이가 자산 선택을 바꾸는지, 같은 자산에서도 어떤 조건에 따라 필요한 자료나 행동이 달라지는지 찾는다.

- 요청, 대상 경로, `description` 등 로드 전에 보이는 정보만으로 어떤 자산을 언제 적용하고 제외할지 구분할 수 있게 한다.
- 각 분기에서 이미 확보한 정보를 기준으로 어떤 컨텍스트를 언제 더 읽고 무엇을 건너뛸지 정한다. 필수 자료를 얻지 못할 때는 허용된 대안이나 보류할 판단을 명시한다.
- 로드한 내용이 어떤 판단에 쓰이는지, 그 판단에 따라 무엇을 수행하거나 생략하고 어떤 결과에서 멈출지 지침에 반영한다.

교정을 받으면 이번 요청에만 해당하는 조건과 계속 적용할 요구를 구분한다. 요청부터 실제 행동까지 근거를 따라 처음 어긋난 지점을 찾는다.

- 잘못된 자산을 골랐거나 필요한 자산을 놓쳤다면 선택·제외 조건과 당시 보인 설명을 살핀다.
- 선택이 맞았다면 필요한 지침이 제때 로드됐는지, 해당 분기에서 무엇을 하고 언제 멈추도록 했는지 확인한다. 올바른 지침이 이미 있다면 경고를 덧붙이기 전에 다른 행동을 유도한 진입점·기본값·예제를 찾는다.

## Writing Effective Assets

Rule, Skill, Subagent 본문을 작성·개선할 때 지침·문장·섹션에 공통 적용한다.

### Instructions

- 모델이 이미 아는 일반 상식이나 린터·CI가 강제하는 기계 규칙은 쓰지 않고, 기본값으로 자주 틀리는 판단 기준, 저장소·도메인 고유 계약, 순서 의존성, 필수 금지 경계만 남긴다.
- 삭제 테스트: 문장을 지웠을 때 구체적인 실패나 오동작이 떠오르지 않으면 과잉 지침이므로 삭제한다.
- 모든 것을 설명하려 하지 않는다. 출력 양식, 이모지, 타 영역 전문 절차처럼 이 자산이 소유하지 않는 컨텍스트는 본문에 넣지 않고 대상 저장소의 템플릿·관행·전문 자산에 맡긴다.
- 규칙과 예외를 한 위치에 모아 비국소적 예외를 없애고, `description`·상단 원칙·경계·각 항목 사이에 모순이 없게 맞춘다.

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

## Skill Authoring

Skill은 모델의 판단으로 동일 컨텍스트에 동적 로드되므로 활성화 신호, 자유도와 구조 적합성, 패키지 이식성에 집중한다.

- 활성화와 분리: 선택·제외 조건은 본문에 숨기지 않고 `description`에 드러내며, 기능·권한·역할이 갈라지면 옵션으로 뭉치지 않고 별도 Skill로 분리한다.
- 자유도와 실행 구조: 결정론적이고 취약한 작업은 엄격한 순서·게이트·동봉 스크립트로 고정하고, 분기·단계 확인 작업은 각 단계 첫 줄에 스킵 조건을 둔 선형 `Playbook`이나 단건 반복 루프로, 맥락 의존적 설계·작성 작업은 억지 워크플로 없이 `Goal`·`Principles`·`Boundaries` 중심의 판단 가이드로 구성한다.
- 패키지와 스크립트: `SKILL.md`만으로 충분하면 플랫하게 유지하고, 독립적으로 건너뛸 수 있거나 분량이 큰 기준만 `references/`로 내린다. 반복 기계 작업은 단일 실행 가능(표준 라이브러리·PEP 723)·도구 중립적 `scripts/`로 분리한다.
- 이식성과 의존성: 배포 패키지에는 실행에 필요한 파일만 남기고 패키지 내부 상대 경로만 사용하며, 실제 외부·스킬 의존성은 `compatibility` 필드에 명시한다.

## References

필요한 판단에 해당하는 레퍼런스만 선택 로드한다.

- [Cost Efficiency](references/cost-efficiency.md) (공통): 토큰·추론·탐색 비용, 도구·런너 중립성, 고비용 실행 게이트를 판단할 때만 읽는다. 단순 문구 다듬기나 배치만 다룰 때는 건너뛴다.
- [Description Authoring](references/description-authoring.md) (공통): `description`·색인 요약·도구 설명처럼 탐색·소비 판단용 한정 문자열을 작성·검토할 때만 읽는다. 본문만 수정할 때는 건너뛴다.
- [Progressive Loading](references/progressive-loading.md) (공통): 컨텍스트 계층화, 파일 분리·통합, 동적 CLI 분기 로딩, 로드 트리거를 설계할 때만 읽는다. 단일 짧은 문서를 다듬을 때는 건너뛴다.
- [Placement, Harnessing, and Rules](references/placement-and-rules.md) (하네싱·Rule): 기계적 하네싱 여부, 자산 유형 소유 결정, Rule 배치·정본·안전한 중복 정리가 필요할 때만 읽는다. Skill·Subagent 본문이나 공통 기준만 다룰 때는 건너뛴다.
- [Subagent Authoring](references/subagent.md) (Subagent): 권한·범위·역할 중심의 Subagent 설계(런타임 하네싱, 컨텍스트 격리·최소 인계, 모델 분리, 병렬 조정·종료)를 다룰 때만 읽는다. Rule·Skill 작업이나 공통 기준만 다룰 때는 건너뛴다.
