---
name: mols-orchestrator
description: >-
  Coordinate delegation and collaboration among L1–L3 mols agents.
  Select roles, independent sessions, and native subagents by caller.
  Use before agent delegation or when coordinating handoffs.
  Not for L4 workers or self-contained specialist work.
compatibility: Requires access to configured mols agent definitions and authorized agent execution tools.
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

## Scope

L1–L3에서 다른 에이전트를 호출하기 전 또는 협업·인계를 조율할 때 사용한다. 현재 설정된 역할과 호출 관계를 확인한다. 업무의 종류만으로 자신의 역할이나 Main Agent 자격을 바꾸지 않는다. 자체 역할 지침만으로 충분한 작업과 L4에는 로드하지 않는다.

## Role Routing

| Level | Role / Agent | Collaboration | Caller | Execution | Context |
| --- | --- | --- | --- | --- | --- |
| L1 | Delegate / `mols-delegate` | 조율·수평 확장 | Human | Independent | [Delegate](roles/delegate.md) |
| L2 | Implementation Lead / `mols-implementer` | 설계·구현·수정 | Human, L1 | Independent | [Implementation](roles/implementer.md) |
| L3 | Verification Lead / `mols-verifier` | 독립 검토·검증 | Human, L1, L2 | Human/L1: Independent; L2: Native | [Verification](roles/verifier.md) |
| L3 | Research Lead / `mols-researcher` | 조사·실증 | Human, L1, L2 | Human/L1: Independent; L2: Native | 기존 역할 정의 |
| L3 | Advisory Lead / `mols-advisor` | 기술적 판단·자문 | Human, L1, L2 | Human/L1: Independent; L2: Native | [Advisory](roles/advisor.md) |
| L4 | Auxiliary | 제한된 보조 실행 | 담당 Lead만 | Native | 호출자의 역할 파일 |

Level은 위임 계층이며 모델·전문성의 등급이 아니다. 명시된 호출 관계만 허용하며 인접 Level을 반드시 거치지 않는다. Independent는 별도 접근·후속 요청이 가능한 세션, Native는 호출자의 프로바이더 네이티브 Subagent다. L1·L2는 사용자 선택에 따른 Main Agent가 될 수 있고 L3는 독립 세션이어도 팀 전체의 Main Agent가 아니다.

## Context Loading

- 위 표에서 자신의 역할에 연결된 파일만 읽는다. 별도 파일이 없으면 기존 역할 정의를 사용한다. 다른 역할은 협업에 필요한 표의 정보로 파악하며 상세 지침을 읽거나 전달하지 않는다.
- [Independent execution](references/independent.md): 독립 세션을 실제로 시작·조회·재사용하거나 조율할 때만 읽는다. 현재 자신이 독립 세션에서 실행 중이라는 이유만으로 읽지 않는다.
- [Native execution](references/native.md): 네이티브 Subagent를 실제로 호출하거나 재개할 때만 읽는다. Subagent로 호출되었다는 이유만으로 읽지 않는다.

현재 런타임에 대한 상세 로드는 선택한 실행 방식 이후에 결정한다. 다른 환경과 다른 역할의 상세 맥락은 로드하지 않는다.

## Collaboration

- 각 Lead가 핵심 업무와 결과 책임을 유지한다. 역할·권한은 기존 에이전트 정의와 런타임 설정을 따르며, 실행 방식은 위 표와 담당 Lead의 L4 호출 계약을 따른다. 지원되지 않는 호출이나 권한은 다른 실행 방식으로 대체하지 않는다.
- 위임에는 실제 호출자·대상 역할·목표·범위·권한·완료 조건과 필요한 기준 리비전·원자료·결과 전달 경로를 포함한다. L1–L3 수신자는 협업에 필요한 경우 스킬을 로드하고 자신의 역할에 연결된 컨텍스트를 사용한다. 호출자의 전체 대화·역할 지침과 독립 판단을 해칠 기존 결론은 전달하지 않는다.
- 병렬 변경은 소유권·공유 계약·작업 공간 충돌을 먼저 해소한다. 독립 작업을 계속할 수 있으면 진행하고 결과에 의존하는 시점에만 기다린다.
- 결과는 요청자에게 근거·변경 상태·미확인 사항과 함께 반환한다. 위임 범위를 넘는 결정이나 차단 원인을 알리고, 작업 접수나 종료만으로 완료를 판단하지 않는다.
