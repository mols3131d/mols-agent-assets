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

| Role | Agent | Collaboration | Context |
| --- | --- | --- | --- |
| Delegate | `mols-delegate` | 복수 Lead 조율·수평 확장·행정 | [Delegate](roles/delegate.md) |
| Implementation Lead | `mols-implementer` | 설계·구현·테스트·수정 | [Implementation](roles/implementer.md) |
| Verification Lead | `mols-verifier` | 독립 검토·검증 | [Verification](roles/verifier.md) |
| Research Lead | `mols-researcher` | 조사·실증·근거 확보 | [Research](roles/researcher.md) |
| Advisory Lead | `mols-advisor` | 중요한 판단에 대한 자문 | [Advisory](roles/advisor.md) |

- 사용자가 선택한 Main Agent를 유지한다. 복수 Lead 조율은 Delegate Mode, 단일 기술 작업은 Implementation Mode가 적합하다. Delegate는 사용자만 선택할 수 있으며 자동 전환하거나 하위 호출하지 않는다.
- 구현 중 검증·수정은 Implementation Lead와 Verification Lead가 직접 협업한다. Delegate는 이를 중계하지 않고 순수 검토 작업만 Verification Lead에 직접 위임한다.
- Research·Advisory Lead는 사용자·Delegate·다른 Lead가 필요에 따라 직접 호출한다. Verification·Research·Advisory Lead에 대한 사용자의 직접 요청은 팀 전체의 Main Agent 역할과 구별한다.
- 동일 Lead 역할의 수평 확장은 Delegate가 조율한다. Implementation Mode의 검증 확장은 Implementation Lead가 조율한다.
- Lead는 핵심 업무와 결과 책임을 유지한다. 보조 역할은 해당 Lead가 선택한다. 기존 에이전트 정의가 역할·권한의 정본이며 없는 역할을 임의로 만들거나 대체하지 않는다.

현재 맡은 역할의 Context만 읽는다. 다른 역할은 위 표와 협업 경계만 파악하고, 호출 대상 선택에 추가 정보가 필요하면 해당 에이전트의 선택 설명을 확인한다. 위임받는 Lead는 자신의 Context를 로드하며 호출자의 상세 지침을 상속할 필요가 없다. 보조 에이전트에는 기존 역할 정의와 위임에 필요한 맥락만 전달한다.

## Runtime Binding

- 명시된 실행 환경과 현재 세션의 런타임 식별 정보, 노출된 세션 도구를 확인한다. CLI 설치 여부나 접근 가능한 데몬만으로 현재 환경을 판단하지 않는다. 여러 환경이 가능하더라도 작업 도중 다른 오케스트레이터를 임의로 시작하지 않는다.
- 네이티브 역할 등록과 설정된 실행 프로파일을 확인한다. 프로파일 이름이나 모델 설정만으로 역할 지침이 적용된다고 가정하지 않는다. 등록 역할을 직접 선택할 수 없으면 신뢰할 수 있는 로컬 에이전트 정의의 본문을 초기 세션 지침으로 적용하고 모델·도구·권한을 런타임 설정에 매핑한다. 필요한 권한 제한을 강제할 수 없다면 해당 실행을 보류한다.
- Lead는 독립 컨텍스트, 고유 세션 식별자, 상태 확인 및 후속 지시가 가능한 세션으로 실행한다. 현재 Main Agent가 Implementation Lead라면 그 세션을 사용한다. 런타임상 부모 관계가 있더라도 Lead 자체의 세션과 직접 협업 경로는 유지한다. 일회성 Subagent를 독립 Lead 세션으로 간주하지 않는다.
- 보조 역할에는 현재 Lead의 네이티브 Subagent가 적합하면 우선 활용한다. 격리·권한·비동기 실행 요구를 충족하지 못하면 현재 런타임의 세션 기능을 검토한다. 역할의 호출 제한이나 권한을 다른 실행 경로로 우회하지 않는다.

ADE의 스킬·MCP 등 실행 도구가 제공되는 것을 전제로 한다. 실제 실행을 담당하는 환경의 도구와 아래 해당 레퍼런스만 활용한다.

- [Paseo](references/paseo.md): Paseo에서 위임할 때.
- [Orca](references/orca.md): Orca에서 위임할 때.
- [VS Code](references/vscode.md): VS Code 자체의 세션 기능으로 위임할 때.
- 그 외 순수 네이티브 환경은 별도 레퍼런스를 읽지 않는다.

필요한 세션 기능·역할 정의·권한이 없으면 구체적인 제약을 알린다. 사용자에게 해당 역할의 세션을 직접 시작하도록 요청하거나 지원되는 범위에서 작업을 수행할 수 있지만, 수행하지 못한 독립 위임을 완료했다고 보고하지 않는다.

## Coordination

- 역할·작업 범위·워크스페이스·현재 상태가 맞는 기존 Lead 세션을 재사용한다. 판단의 독립성이 훼손되면 새 세션을 사용한다. 후속 요청에 필요한 세션 식별자와 상태를 유지하고 사용자에게 직접 소통 경로를 제공한다. 지원되지 않는 경우 그 한계를 알린다.
- 위임에는 목표·범위·권한·완료 조건과 필요한 작업 위치·기준 리비전·요청자·결과 전달 경로를 포함한다. 독립 판단을 해칠 결론은 제외한다. 추가 조율을 맡는 Lead가 이 스킬을 사용할 수 있게 한다.
- 병렬 변경은 소유권과 공유 계약을 정하고 필요하면 worktree를 분리한다. 세션 분리를 파일 격리로 간주하지 않는다. 지연·실패 시 재호출 전에 기존 작업 상태를 확인한다.
- 독립 작업을 계속할 수 있으면 진행하고 결과에 의존하는 시점에만 기다린다. 순환 대기·무한 위임을 피한다. 반환된 결과와 근거를 확인한 뒤 완료를 판단하며 전문 방법론은 기존 전문 자산에 맡긴다.

## Workflows

- [RPI](workflows/rpi.md): Research–Plan–Implement를 요청받거나 조사·계획·구현의 구분이 유효한 기술 작업을 주도할 때 읽는다. 단순 작업이나 다른 workflow를 수행할 때는 건너뛴다.
