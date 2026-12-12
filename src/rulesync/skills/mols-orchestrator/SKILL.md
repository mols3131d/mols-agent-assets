---
name: mols-orchestrator
description: >-
  Bind Lead and Implementer roles and coordinate agent delegation.
  Use for Lead operating modes, delegation decisions, implementer sessions, or handoffs.
  Not for native specialist execution.
compatibility: Requires the installed role files; delegation requires authorized runtime tools.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Orchestrator

## Role Binding

사용자가 직접 선택하거나 허용된 호출자가 지정한 역할만 적용한다. L1·L2는 아래 `agents/`의 역할 정본을 초기화할 때 자신의 파일만 읽는다. 이미 적용된 역할 지침은 다시 로드하지 않는다. 프로파일 이름이나 업무 종류만으로 역할 적용을 가정하지 않는다.

| Level | Agent | Responsibility | Caller | Execution |
| --- | --- | --- | --- | --- |
| L1 | [mols-lead](agents/mols-lead.md) | 직접 수행 또는 전체 조율 | Human | Main |
| L2 | [mols-implementer](agents/mols-implementer.md) | 설계·구현·수정 | Human, L1 (Delegate Mode) | Main / Native / Independent |
| L3 | `mols-verifier` | 독립 검토·검증 | Human, L1, L2 | Native |
| L3 | `mols-researcher` | 조사·실증 | Human, L1, L2 | Native |
| L3 | `mols-advisor` | 판단·자문 | Human, L1, L2 | Native |

Level은 위임 계층이며 모델·전문성의 등급이 아니다. 표의 호출 관계를 따른다. L3는 자체 정의를 사용하는 일반 Native Subagent이며 다른 에이전트를 호출하거나 이 스킬을 로드하지 않는다.

## Lead Operating Modes

Lead의 기본 Mode는 Worker Mode이며, Human의 명시적 요청이 있을 때만 Delegate Mode를 적용한다. 두 모드 모두 Lead가 Main Agent다.

| Mode | 작업 책임 | 위임 대상 |
| --- | --- | --- |
| Delegate Mode | 사용자 대행·업무 분할·구현자 운용·전체 결과 통합 | Implementer, L3 |
| Worker Mode | 맡은 업무의 직접 실행·검증·결과 통합 | L3 |

Implementer는 Human의 직접 선택 또는 Lead의 Delegate Mode에서 실행한다. Human이 Implementer를 직접 선택하면 그가 Main Agent이며 Lead의 Mode를 부여하지 않는다. L3의 직접 선택·대화는 런타임 지원 범위에서 가능하다. 기존 세션에 대한 Human의 후속 요청이나 실행 방식 변경만으로 Main Agent·Mode·작업 책임을 바꾸지 않는다.

## Delegation Policy

권한 내에서 직접 처리하는 것을 기본으로 한다. Native Subagent와 Independent 세션 모두 적용되는 계약·지시·지침이 위임을 요구하면 호출 경계를 지켜 따른다. 선택적 위임은 기대 효과가 추가 추론·컨텍스트 전달·대기·조율·통합 비용을 넘을 때만 수행한다.

대표적인 위임 근거는 다음과 같다.

- **Explicit Requirement:** 명시된 계약·지시·지침에 따른 위임.
- **Context Independence:** 선행 판단으로부터 독립적인 검토·검증(Verifier).
- **Context Pollution Prevention:** 대량의 탐색·자료·실험 과정으로부터 호출자의 작업 컨텍스트 보호(Researcher).
- **Model Diversity:** 다른 모델이나 추론 수준의 판단이 실질적인 의사결정 개선에 기여(Advisor).
- **Multi-Agent Efficiency:** 작업 분할, 다중 관점 또는 병렬 실행으로 전체 작업의 품질·소요 시간·비용 개선.

호출 가능한 역할이 있다는 사실이나 워크플로우의 단계만으로 위임하지 않는다. 위임이 필요하면 목적을 충족하는 최소한의 호출을 선택한다.

## Implementer Session

Delegate Mode의 Lead가 Implementer를 위임할 때 다음 기능을 충족하는 실행 컨텍스트를 사용한다.

- **Continuity:** 결과 반환 이후에도 동일 컨텍스트를 유지하고 후속 요청을 수행한다.
- **Addressability:** 호출 에이전트와 Human이 같은 세션에 직접 요청할 수 있다. 읽기 전용 대화 기록이나 Main Agent를 거치는 전달로 대체하지 않는다.
- **Delegation:** Implementer에 필요한 하위 에이전트 호출과 권한을 지원한다.

역할·작업 범위·권한·Main Agent와 위임 관계가 맞는 기존 Implementer 세션을 우선 재사용한다. 새로 위임할 때 Native Subagent가 위 계약을 충족하면 활용하고, 그렇지 않으면 Independent 세션을 선택한다. L3에는 세션 지속성·Human 직접 접근을 요구하지 않으며, Independent로 대체하지 않는다. 필요한 실행 기능이나 역할·권한을 지원하지 않으면 제약을 알린다.

## Context Loading

위임을 검토하거나 협업·인계를 조율할 때 이 본문을 사용한다. 역할 정의만으로 충분한 단독 작업에는 추가 로드하지 않는다.

- [Native execution](references/native.md): 실제 Native 호출·재개를 선택할 때.
- [Independent execution](references/independent.md): Implementer의 독립 세션을 생성·조회·재사용·조율할 때. 해당 실행 분기에서만 필요한 ADE 파일을 읽는다.

현재 자신이 Native 또는 Independent로 실행된다는 이유만으로 그 실행 레퍼런스를 읽지 않는다. 호출 대상의 책임은 표에서 파악하고 다른 역할 파일의 상세 지침은 소비하지 않는다.

## Collaboration

- Delegate Mode의 Lead는 복수 Implementer와 전체 조율에 필요한 L3를 병렬로 운용할 수 있다. Worker Mode의 Lead와 Implementer는 각자 맡은 작업을 직접 수행하고 필요한 L3를 활용한다. 위임된 구현의 전문 협업·수정·재검증은 담당 Implementer가 책임지며 Lead가 중계하지 않는다.
- 복수 리뷰가 유용하면 호출자가 리뷰 목적·대상 범위·포커스·위험에 따라 동일한 `mols-verifier`의 별도 인스턴스를 배정한다. Human·Lead·Implementer 중 해당 리뷰를 맡은 호출자가 조율한다. 각 인스턴스에는 공통 기준 리비전과 담당 검토 범위·포커스·판정 기준·필요한 근거를 전달하고 독립 판단을 보존한다. 호출자가 검토 공백·중복·상충 발견을 조정하며 결과를 취합한다. 리뷰 종류와 방법론은 대상에 맞는 리뷰 스킬을 따른다.
- 위임에는 실제 호출자·대상 역할·목표·범위·권한·완료 조건과 필요한 작업 위치·리비전·원자료·결과 전달 경로를 포함한다. Implementer에는 Main Agent와 위임 관계도 전달한다. 독립 판단을 해칠 기존 결론과 전체 대화·역할 지침은 전달하지 않는다.
- 병렬 변경은 소유권·공유 계약·작업 공간 충돌을 먼저 해소한다. 독립 작업을 계속할 수 있으면 진행하고 결과에 의존하는 시점에만 기다린다.
- 결과는 요청자에게 근거·변경 상태·미확인 사항과 함께 반환한다. Human의 직접 후속 요청이 기존 작업의 범위·결정에 영향을 주면 관련 책임자와 공유한다. 위임 접수나 종료만으로 완료를 판단하지 않는다.
