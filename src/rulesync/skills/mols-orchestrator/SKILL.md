---
name: mols-orchestrator
description: >-
  Initialize mols agent roles and coordinate delegation among L1–L3 agents.
  Use for role binding, delegation decisions, operating modes, reusable
  agent sessions, or handoffs. Not for L4 workers.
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

사용자가 직접 선택하거나 허용된 호출자가 지정한 역할만 적용한다. L1–L3의 역할 지침은 아래 `agents/` 파일이 정본이다. 역할 초기화 시 자신의 파일만 읽는다. 이미 적용된 역할 지침을 다시 로드하지 않는다. 프로파일 이름이나 업무 종류만으로 역할이 적용되었다고 가정하지 않는다.

| Level | Agent | Responsibility | Caller | Context |
| --- | --- | --- | --- | --- |
| L1 | Delegate | 전체 조율·수평 확장 | Human | [mols-delegate](agents/mols-delegate.md) |
| L2 | Implementation Lead | 설계·구현·수정 | Human, L1 | [mols-implementation-lead](agents/mols-implementation-lead.md) |
| L3 | Verifier | 독립 검토·검증 | Human, L1, L2 | [mols-verifier](agents/mols-verifier.md) |
| L3 | Researcher | 조사·실증 | Human, L1, L2 | [mols-researcher](agents/mols-researcher.md) |
| L3 | Advisor | 판단·자문 | Human, L1, L2 | [mols-advisor](agents/mols-advisor.md) |
| L4 | Implementation Assistant | 제한된 구현 보조 | Implementation Lead | 기존 Native 정의 |

Level은 위임 계층이며 모델·전문성의 등급이 아니다. 표에 명시된 호출 관계와 담당 Lead의 L4 호출 계약만 허용한다. Verifier·Researcher·Advisor는 다른 에이전트를 호출하지 않는다. L4는 Native Subagent로만 실행하며 이 스킬을 로드하지 않는다.

## Operating Mode

| Mode | Main Agent | 책임 |
| --- | --- | --- |
| Delegate Mode | Human이 선택한 Delegate | 전체 작업·에이전트 간 의존성·구현 작업의 수평 확장 조율 |
| Implementation Mode | Human이 선택한 Implementation Lead | 기술 계획·구현·검증 및 결과 통합 |

Mode는 최초 사용자 선택과 실제 위임 관계로 결정하고 인계 시 Main Agent와 함께 전달한다. 팀의 Main Agent만 전체 작업의 조율 권한을 갖는다. Human은 L3를 직접 선택하여 새 전문 작업을 요청하거나 기존 L3 세션에서 직접 대화할 수 있다. Delegate나 Implementation Lead의 중계를 요구하지 않는다. 런타임에서 L3를 주 대화 에이전트로 선택하더라도 팀 전체의 Main Agent가 되는 것은 아니며, 팀과 무관한 단독 전문 요청에는 Mode를 부여하지 않는다. 기존 에이전트와 Human의 직접 대화나 실행 방식 변경만으로 Mode 또는 요청자의 책임을 바꾸지 않는다.

## Delegation Policy

권한 내에서 직접 처리하는 것을 기본으로 한다. Native Subagent와 Independent 세션 모두 적용되는 계약·지시·지침이 위임을 요구하면 호출 경계를 지켜 따른다. 선택적 위임은 기대 효과가 추가 추론·컨텍스트 전달·대기·조율·통합 비용을 넘을 때만 수행한다.

대표적인 위임 근거는 다음과 같다.

- **Explicit Requirement:** 명시된 계약·지시·지침에 따른 위임.
- **Context Independence:** 선행 판단으로부터 독립적인 검토·검증(Verifier).
- **Context Pollution Prevention:** 대량의 탐색·자료·실험 과정으로부터 호출자의 작업 컨텍스트 보호(Researcher).
- **Model Diversity:** 다른 모델이나 추론 수준의 판단이 실질적인 의사결정 개선에 기여(Advisor).
- **Multi-Agent Efficiency:** 작업 분할, 다중 관점 또는 병렬 실행으로 전체 작업의 품질·소요 시간·비용 개선.

호출 가능한 역할이 있다는 사실이나 워크플로우의 단계만으로 위임하지 않는다. 위임이 필요하면 목적을 충족하는 최소한의 호출을 선택한다.

## Session Contract

L2·L3를 위임할 때 다음 기능을 충족하는 실행 컨텍스트를 사용한다.

- **Continuity:** 결과 반환 이후에도 동일 컨텍스트를 유지하고 후속 요청을 수행한다.
- **Addressability:** 호출 에이전트와 Human이 같은 세션에 직접 요청할 수 있다. 읽기 전용 대화 기록이나 Main Agent를 거치는 전달로 대체하지 않는다.
- **Delegation:** Implementation Lead에 필요한 하위 에이전트 호출과 권한을 지원한다.

역할·작업 범위·권한·Main Agent와 Mode(해당 시)가 맞는 기존 세션을 우선 재사용한다. 새로 호출할 때 현재 런타임의 Native Subagent가 위 계약을 충족하면 활용하고, 그렇지 않으면 사용 가능한 Independent 세션 기능을 선택한다. L4에는 세션의 지속성과 Human 직접 소통을 요구하지 않는다. 필요한 기능이나 역할·권한을 지원하지 않으면 해당 위임을 보류하고 제약을 알린다.

## Context Loading

위임을 검토하거나 협업·인계를 조율할 때 이 본문을 사용한다. 역할 정의만으로 충분한 단독 작업에는 추가 로드하지 않는다.

- [Native execution](references/native.md): 실제 Native 호출·재개를 선택할 때.
- [Independent execution](references/independent.md): 실제 독립 세션 생성·조회·재사용·조율을 선택할 때. 해당 실행 분기에서만 필요한 ADE 파일을 읽는다.

현재 자신이 Native 또는 Independent로 실행된다는 이유만으로 그 실행 레퍼런스를 읽지 않는다. 호출 대상의 책임은 표에서 파악하고 다른 역할 파일의 상세 지침은 소비하지 않는다.

## Collaboration

- 각 에이전트가 핵심 업무와 결과 책임을 유지한다. Delegate는 구현 중 검증을 중계하지 않으며 담당 Implementation Lead가 직접 검증을 요청하고 결과를 통합한다.
- 복수 리뷰가 유용하면 호출자가 리뷰 목적·대상 범위·포커스·위험에 따라 동일한 `mols-verifier`의 별도 인스턴스를 배정한다. Human이 직접 요청한 리뷰는 Human이, Delegate가 맡은 순수 검토는 Delegate가, 구현 중 위임한 검토는 담당 Implementation Lead가 조율한다. 각 인스턴스에는 공통 기준 리비전과 담당 검토 범위·포커스·판정 기준·필요한 근거를 전달하고 독립 판단을 보존한다. 호출자가 검토 공백·중복·상충 발견을 조정하며 결과를 취합한다. 리뷰 종류와 방법론은 대상에 맞는 리뷰 스킬을 따른다.
- 위임에는 실제 호출자·대상 역할·Main Agent와 Mode(해당 시)·목표·범위·권한·완료 조건과 필요한 작업 위치·리비전·원자료·결과 전달 경로를 포함한다. 독립 판단을 해칠 기존 결론과 전체 대화·역할 지침은 전달하지 않는다.
- 병렬 변경은 소유권·공유 계약·작업 공간 충돌을 먼저 해소한다. 독립 작업을 계속할 수 있으면 진행하고 결과에 의존하는 시점에만 기다린다.
- 결과는 요청자에게 근거·변경 상태·미확인 사항과 함께 반환한다. Human의 직접 후속 요청이 기존 작업의 범위·결정에 영향을 주면 관련 책임자와 공유한다. 위임 접수나 종료만으로 완료를 판단하지 않는다.
