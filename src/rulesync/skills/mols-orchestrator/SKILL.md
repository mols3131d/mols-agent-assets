---
name: mols-orchestrator
description: >-
  Coordinate Delegate–Lead work across native agent runtimes and independent
  ADE sessions. Use when selecting, delegating to, or coordinating specialist
  agents for implementation, verification, research, or advice. Reuse configured
  mols agents and keep Leads in independently addressable sessions. Not for
  routine solo work or replacing runtime-native orchestration.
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

## Goal

기존 에이전트의 책임 경계를 유지하면서 역할에 맞는 실행 컨텍스트·세션·권한을 선택한다. 독립 판단과 병렬화의 실익이 있는 작업만 위임하고, 실제 실행과 상태 관리는 현재 런타임에 맡긴다.

## Role Routing

| Role | Agent | Execution |
| --- | --- | --- |
| Delegate | `mols-delegate` | Human-selected main session |
| Implementation Lead | `mols-implementer` | Main or independent Lead session |
| Verification Lead | `mols-verifier` | Independent Lead session |
| Research Lead | `mols-researcher` | Independent Lead session |
| Advisory Lead | `mols-advisor` | Independent Lead session |
| Implementation Assistant | `mols-implementer-worker` | Bounded worker of Implementation Lead |
| Adversarial Reviewer | `mols-verifier-challenger` | Bounded worker of Verification Lead |
| Antithesis | `mols-advisor-antithesis` | Bounded worker of Advisory Lead |

- 사용자가 선택한 Main Agent를 유지한다. 복수 Lead 조율에는 Delegate Mode, 단일 기술 작업에는 Implementation Mode가 적합하다. Delegate를 다른 에이전트의 하위 역할로 호출하거나 자동으로 전환하지 않는다.
- Delegate는 독립 구현 작업을 Implementation Lead에, 순수 검토 작업을 Verification Lead에 위임한다. 구현 중 검증·수정은 Implementation Lead와 Verification Lead가 직접 협업한다. Verification Lead는 근거와 수정 조건을 Implementation Lead에 반환하고, 수정 후 재검증은 Implementation Lead의 새 요청으로 시작한다.
- Research Lead와 Advisory Lead는 사용자·Delegate·다른 Lead가 직접 활용할 수 있다. Lead의 개별 업무에 대한 사용자 직접 요청은 팀 전체의 Main Agent 역할을 의미하지 않는다.
- 각 Lead는 핵심 작업을 직접 수행한다. 보조 역할은 해당 Lead가 필요할 때만 호출한다. 설치된 다른 전문 에이전트가 있으면 실제 역할 계약에 따라 활용하되, 없는 역할을 있다고 가정하거나 다른 역할을 임의로 대체하지 않는다.

## Runtime Binding

- 명시된 실행 환경과 현재 세션의 런타임 식별 정보, 노출된 세션 도구를 확인한다. CLI 설치 여부나 접근 가능한 데몬만으로 현재 환경을 판단하지 않는다. 여러 환경이 가능하더라도 작업 도중 다른 오케스트레이터를 임의로 시작하지 않는다.
- 네이티브 역할 등록과 설정된 실행 프로파일을 확인한다. 프로파일 이름이나 모델 설정만으로 역할 지침이 적용된다고 가정하지 않는다. 등록 역할을 직접 선택할 수 없으면 신뢰할 수 있는 로컬 에이전트 정의의 본문을 초기 세션 지침으로 적용하고 모델·도구·권한을 런타임 설정에 매핑한다. 필요한 권한 제한을 강제할 수 없다면 해당 실행을 보류한다.
- Lead는 독립 컨텍스트, 고유 세션 식별자, 상태 확인 및 후속 지시가 가능한 세션으로 실행한다. 현재 Main Agent가 Implementation Lead라면 그 세션을 사용한다. 런타임상 부모 관계가 있더라도 Lead 자체의 세션과 직접 협업 경로는 유지한다. 일회성 Subagent를 독립 Lead 세션으로 간주하지 않는다.
- 보조 역할에는 현재 Lead의 네이티브 Subagent가 적합하면 우선 활용한다. 격리·권한·비동기 실행 요구를 충족하지 못하면 현재 런타임의 세션 기능을 검토한다. 역할의 호출 제한이나 권한을 다른 실행 경로로 우회하지 않는다.

| Active runtime | Execution binding |
| --- | --- |
| Native provider or IDE | 제공되는 역할 선택, 세션 생성·조회·메시지 기능을 활용한다. 예를 들어 VS Code에서 세션 도구가 노출되면 별도 채팅 세션을 Lead에 사용한다. 네이티브 Subagent가 Lead의 세션 요구를 충족하는 경우에도 사용할 수 있다. |
| Paseo | 설치된 `paseo` 스킬 또는 현재 버전의 MCP/CLI 계약을 따른다. 역할에 맞는 프로파일을 확인하고 Paseo 세션으로 Lead를 실행한다. 호스트와 agent ID를 함께 관리한다. |
| Orca | 설치된 `orca-cli` 스킬로 Lead 세션을 관리한다. 기존 Run을 사용하거나 구조화된 작업 관리가 필요한 경우에만 `orchestration` 스킬과 현재 Run의 계약을 따른다. 역할 적용만을 위해 Run을 생성하지 않는다. |

필요한 세션 기능·역할 정의·권한이 없으면 구체적인 제약을 알린다. 사용자에게 해당 역할의 세션을 직접 시작하도록 요청하거나 지원되는 범위에서 작업을 수행할 수 있지만, 수행하지 못한 독립 위임을 완료했다고 보고하지 않는다.

## Coordination

- Lead 세션을 재사용할 때 역할·작업 범위·워크스페이스·현재 상태가 맞는지 확인한다. 독립적인 판단을 오염시키는 기존 컨텍스트가 있다면 새 세션을 사용한다. 후속 요청이 가능하도록 세션 식별자와 작업 상태를 유지한다. 사용자에게 해당 세션에서 직접 대화할 수 있는 경로를 제공하고, 런타임이 이를 지원하지 않으면 그 한계를 명시한다.
- 동일 Lead 역할의 독립 작업 확장은 Delegate가 조율한다. Implementation Mode에서 구현 중 복수 Verification Lead가 필요하면 Main Agent인 Implementation Lead가 조율한다. Delegate Mode의 구현 중 복수 검증은 Delegate가 범위·자원을 조율하되 Implementation Lead가 Verification Lead를 직접 호출하고 결과를 취합한다. Implementation Lead 아래에 또 다른 Implementation Lead를 만들지 않는다.
- 보조 구현은 Implementation Lead가 독립적인 핵심 작업을 계속할 수 있고 기대 효용이 조율·통합 비용보다 클 때만 병렬화한다. 동기 대기만 가능하면 직접 수행한다. 독립 판단을 위한 보조 위임은 목적과 비용에 맞춰 별도로 판단한다.
- 위임에는 역할, 목표, 허용 범위·권한, 작업 위치와 기준 리비전, 완료 조건, 요청자와 결과 전달 경로 중 필요한 정보를 전달한다. 검토·반증의 독립성을 해칠 수 있는 기존 결론은 필요한 경우에만 전달한다. 추가 조율을 맡는 Lead가 이 스킬을 사용할 수 있게 한다. 전문 방법론은 해당 역할의 Skill에 맡긴다.
- 병렬 변경은 소유권과 공유 계약을 정하고 필요한 경우 런타임의 worktree 격리를 활용한다. 세션 분리를 파일 격리로 간주하지 않는다. 동일 작업을 중복 호출하지 않으며, 응답 지연·실패 후 재시도 전에 기존 작업의 상태를 확인한다.
- 요청·결과 교환에는 기존 메시지 및 작업 상태 기능을 활용한다. 다른 독립 작업을 진행할 수 있으면 계속하고 결과에 의존하는 시점에만 기다린다. 순환 대기나 역할 간 무한 위임을 만들지 않는다.
- 담당 Lead가 결과의 검토·통합과 책임을 유지한다. 작업 접수나 프로세스 종료가 아니라 반환된 근거와 변경 상태를 확인하여 완료를 판단한다. 필요 없는 세션을 반복 생성하거나 기존 Lead의 후속 작업 가능성을 불필요하게 없애지 않는다.
