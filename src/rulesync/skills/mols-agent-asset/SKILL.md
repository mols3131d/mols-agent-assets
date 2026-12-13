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

Agent asset(Rule, Skill, Subagent)의 기계적 harness 판단, 유형 선택, 지침·문장·section 작성과 설계·유지보수를 담당한다.

## Principles

- 표준·기술 계약과 협업 관행이 개인 관행보다 우선한다. 개인 관행 위반은 낮은 우선순위로 다룬다.
- 정확도와 안전 경계를 유지하면서 token·추론·탐색 cost를 줄인다.
- 점진적 공개로 context 오염을 막되, 지연 로드 실익이 없는 짧은 지침은 쪼개지 않는다.
- 기계적으로 처리할 수 있는 작업은 native tool이나 script에 위임해 자연어 자산을 최소화한다.

## Boundaries

- read-only 자산 review 요청은 가로채지 않는다.
- 빠르게 변하는 vendor별 schema·field 정본은 복제하지 않는다. 결과에 영향을 줄 때 공식 출처를 확인한다.

## Asset Type Selection

자연어 자산을 만들기 전에 repo·session 공통의 기계적 harness(linter, CI, pre-commit hook, session 권한, sandbox, script)로 해결할 수 있는지 먼저 확인한다. 자연어 자산이 필요하면 로드 방식과 격리 필요성으로 소유 유형을 정한다. 기존 소유자가 적합하면 새 자산을 만들지 않는다.

| Type | Load | When to Use |
| --- | --- | --- |
| Rule | 전역·path·확장자 | 상시·범위 적용, 가장 기초적인 불변식 |
| Subagent | `description` 판단 | 권한·범위·역할·model 분리, 병렬 실행, runtime harness(cost 증가·provider 종속 정당화 시) |
| Skill | `description` 판단 | 현재 맥락을 공유하거나 격리가 불필요한 의도 기반 동적 로드 |

기계적 harness와 유형별 소유 경계 상세 판단은 [Placement, Harnessing, and Rules](references/placement-and-rules.md)를 읽는다.

## Loading and Behavior Scenarios

자산을 설계·개선할 때 대표 요청의 기대 결과와 허용 범위를 먼저 정한다. 비슷한 요청을 비교해 자산 선택과 분기 조건이 달라지는 지점을 찾는다.

- 요청, 대상 path, `description` 등 로드 전 정보만으로 적용과 제외를 구분할 수 있게 한다.
- 각 분기에서 이미 확보한 정보를 기준으로 더 읽을 context와 skip할 대상을 정한다. 필수 자료를 얻지 못할 때의 대안이나 보류 판단을 명시한다.
- 로드한 내용이 어떤 판단에 쓰이고, 무엇을 수행·생략하며, 어떤 결과에서 멈출지 지침에 반영한다.

교정을 받으면 일회성 조건과 지속 요구를 구분한다. 요청부터 실제 action까지 근거를 따라 처음 어긋난 지점을 찾는다.

- 잘못된 자산을 골랐거나 필요한 자산을 놓쳤다면 선택·제외 조건과 당시 보인 설명을 살핀다.
- 선택이 맞았다면 필요한 지침이 제때 로드됐는지, 해당 분기의 action과 종료 조건이 맞는지 확인한다. 올바른 지침이 이미 있다면 경고를 덧붙이기 전에 다른 action을 유도한 진입점·기본값·예제를 찾는다.

## Writing Effective Assets

Rule, Skill, Subagent 본문을 작성·개선할 때 공통 적용한다.

### Instructions

- LLM이 이미 아는 표준 지식이나 linter·CI가 강제하는 기계 rule은 적지 않는다. 기본값으로 자주 틀리는 판단 기준, repo·domain 고유 계약, 순서 의존성, 필수 금지 경계만 남긴다.
- 지워도 구체적인 실패나 오동작이 떠오르지 않는 문장은 삭제한다.
- 출력 양식, emoji, 타 영역 전문 절차처럼 이 자산이 소유하지 않는 context는 본문에 넣지 않는다. 대상 repo의 template·관행·전문 자산에 맡긴다.
- rule과 예외를 같은 위치에 두고, `description`·상단 원칙·경계·각 항목 사이에 모순이 없게 맞춘다.

### Sentences

- 추상 구호 대신 조건(언제), action·금지(무엇을), 예외(어디까지)가 분명한 짧은 문장으로 쓴다.
- 횟수나 범위 제한으로 오인될 구체 숫자 예시(`1 → 2`만 적고 종료 조건 생략) 대신 반복 단위와 종료 조건을 직접 적는다.
- 과도한 한자어 압축, 번역투, 동의어 혼용을 피하고 한 번에 이해되는 표현을 쓴다.
- 중요하지 않은 단어에 장식용 bold를 쓰지 않는다.

### Sections

- `Goal`, `Principles`, `Boundaries`처럼 문서 전체에 걸리는 기준은 상단에 모아 본문에서 반복하지 않는다.
- 문서 성격에 맞는 구조(순차 흐름 또는 주제별 기준)를 택한다.
- 단일 file 안의 중복 요약표나 형식적인 단일 bullet을 없앤다. table과 diagram은 비교·구조 파악에 실질적 이득이 있을 때만 쓴다.
- 한 section에는 하나의 책임만 두고 서로 다른 성격의 rule을 섞지 않는다.

## Skill Authoring

Skill은 model 판단으로 동일 context에 동적 로드되므로 활성화 신호, 자유도와 구조 적합성, package 이식성에 집중한다.

- 활성화와 분리: 선택·제외 조건은 본문에 숨기지 않고 `description`에 드러낸다. 기능·권한·역할이 갈라지면 option으로 뭉치지 않고 별도 Skill로 분리한다.
- 자유도와 구조: 결정론적이고 취약한 작업은 엄격한 순서·gate·동봉 script로 고정한다. 분기·단계 확인 작업은 각 step 첫 줄에 skip 조건을 둔 선형 `Playbook`이나 단건 반복 loop로 구성한다. 맥락 의존적 설계·작성 작업은 억지 workflow 없이 `Goal`·`Principles`·`Boundaries` 중심의 판단 가이드로 구성한다.
- package와 script: `SKILL.md`만으로 충분하면 flat하게 유지한다. 독립적으로 skip할 수 있거나 분량이 큰 기준만 `references/`로 내린다. 반복 기계 작업은 단일 실행 가능(표준 라이브러리·PEP 723)·tool 중립적 `scripts/`로 분리한다.
- 이식성과 의존성: 배포 package에는 실행에 필요한 file만 남기고 내부 상대 path만 쓴다. 실제 외부·skill 의존성은 `compatibility` field에 명시한다.

## References

필요한 판단에 해당하는 reference만 선택 로드한다.

- [Cost Efficiency](references/cost-efficiency.md) (공통): token·추론·탐색 cost, tool·runner 중립성, 고비용 실행 gate를 판단할 때만 읽는다. 단순 문구 다듬기나 배치만 다룰 때는 skip한다.
- [Progressive Loading](references/progressive-loading.md) (공통): context 계층화, file 분리·통합, 동적 CLI 분기 로딩, load trigger를 설계할 때만 읽는다. 단일 짧은 문서를 다듬을 때는 skip한다.
- [Placement, Harnessing, and Rules](references/placement-and-rules.md) (하네싱·Rule): 기계적 harness 여부, 자산 유형 소유 결정, Rule 배치·정본·안전한 중복 정리가 필요할 때만 읽는다. Skill·Subagent 본문이나 공통 기준만 다룰 때는 skip한다.
- [Subagent Authoring](references/subagent.md) (Subagent): 권한·범위·역할 중심의 Subagent 설계(runtime harness, context 격리·최소 인계, model 분리, 병렬 조정·종료)를 다룰 때만 읽는다. Rule·Skill 작업이나 공통 기준만 다룰 때는 skip한다.
