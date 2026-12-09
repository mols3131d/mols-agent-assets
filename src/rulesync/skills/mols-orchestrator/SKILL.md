---
name: mols-orchestrator
description: >-
  Coordinate Delegate–Lead work across native agent runtimes and independent
  ADE sessions. Use when selecting, delegating to, or coordinating specialist
  agents for implementation, verification, research, or advice. Reuse configured
  mols agents with caller-dependent session and native subagent routing. Not
  for routine solo work or replacing runtime-native orchestration.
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

호출자와 역할에 따라 다음 네 가지 실행 유형을 적용한다.

| Type | Role / Agent | Caller and execution | Context |
| --- | --- | --- | --- |
| Human-only | Delegate / `mols-delegate` | Human → Independent | [Delegate](roles/delegate.md) |
| Independent | Implementation Lead / `mols-implementer` | Human, Delegate → Independent | [Implementation](roles/implementer.md) |
| Native-only | Implementation Assistant / `mols-implementer-worker` | Implementation Lead → Native | 기존 정의 |
| Native-only | Adversarial Reviewer / `mols-verifier-challenger` | Verification Lead → Native | 기존 정의 |
| Native-only | Antithesis / `mols-advisor-antithesis` | Advisory Lead → Native | 기존 정의 |
| Caller-dependent | Verification Lead / `mols-verifier` | Human, Delegate → Independent; Implementation Lead → Native | [Verification](roles/verifier.md) |
| Caller-dependent | Research Lead / `mols-researcher` | Human, Delegate → Independent; Implementation Lead → Native | [Research](roles/researcher.md) |
| Caller-dependent | Advisory Lead / `mols-advisor` | Human, Delegate → Independent; Implementation Lead → Native | [Advisory](roles/advisor.md) |

Independent는 독립 세션, Native는 호출자의 프로바이더 네이티브 Subagent를 의미한다. 표에 없는 호출 관계와 실행 형태는 사용하지 않는다.

- 사용자가 선택한 Main Agent를 유지한다. 복수 독립 구현의 조율은 Delegate Mode, 단일 기술 작업은 Implementation Mode가 적합하다. 독립 세션에서 실행되는 Verification·Research·Advisory Lead를 팀 전체의 Main Agent로 간주하지 않는다.
- 구현 중 검증·수정은 Implementation Lead가 Verification Lead와 직접 협업한다. Delegate는 이를 중계하지 않고 순수 검토만 직접 위임한다.
- 독립 구현의 수평 확장은 Delegate가 조율한다. Implementation Lead는 필요한 네이티브 검증·조사·자문 작업을 직접 분할하고 취합한다.
- Lead는 핵심 업무와 결과 책임을 유지한다. 기존 에이전트 정의는 전문 역할·권한의 정본이며, 실행 유형과 호출 관계는 위 표를 따른다.

현재 맡은 역할의 Context만 읽는다. 다른 역할은 위 표와 협업 경계만 파악한다. 위임받는 Lead가 추가 조율을 수행할 때는 자신의 Context를 사용한다. 보조 에이전트에는 기존 역할 정의와 위임에 필요한 맥락만 전달한다.

## Runtime Binding

- 명시된 실행 환경과 현재 세션의 런타임 식별 정보, 노출된 도구를 확인한다. CLI 설치 여부나 데몬 접근 가능성만으로 현재 환경을 판단하지 않는다.
- 등록된 역할 또는 설정된 프로파일을 사용한다. 독립 세션에서 등록 역할을 직접 선택할 수 없으면 신뢰할 수 있는 로컬 정의의 본문을 세션 지침으로 적용하고 모델·도구·권한을 매핑한다. 프로파일 이름만으로 역할 적용을 가정하지 않는다.
- Independent 실행은 별도 컨텍스트·세션 식별자·상태 확인·후속 지시를 지원해야 한다. 이미 해당 역할로 시작된 적합한 독립 세션은 재사용한다.
- Native 실행은 현재 호출자의 프로바이더에 등록된 해당 역할의 네이티브 Subagent를 사용한다. ADE에서 작업 중이어도 Native 실행을 ADE 독립 세션으로 대체하지 않는다.
- 필요한 호출 기능·역할·권한이 없으면 제약을 알리고 해당 위임을 보류한다. 임의의 다른 실행 형태나 런타임으로 우회하지 않는다.

ADE의 스킬·MCP 등 실행 도구가 제공되는 것을 전제로 한다. Independent 실행에 필요한 현재 환경의 레퍼런스만 읽는다.

- [Paseo](references/paseo.md): Paseo에서 독립 세션을 다룰 때.
- [Orca](references/orca.md): Orca에서 독립 세션을 다룰 때.
- [VS Code](references/vscode.md): VS Code 자체의 독립 세션 기능을 사용할 때.
- 순수 네이티브 환경과 Native 위임은 별도의 런타임 레퍼런스를 읽지 않는다.

## Coordination

- 역할·작업 범위·워크스페이스·현재 상태가 맞는 독립 세션을 재사용한다. 독립 판단이 훼손되면 새 세션을 사용한다. 독립 세션의 식별자와 상태를 유지하고 사용자의 직접 소통 경로를 제공한다. Native 실행은 런타임이 지원하는 후속 호출·재개 방식으로 결과를 이어간다.
- 위임에는 목표·범위·권한·완료 조건과 필요한 작업 위치·기준 리비전·요청자·결과 전달 경로를 포함한다. 독립 판단을 해칠 결론은 제외한다. 전문 방법론은 기존 전문 자산에 맡긴다.
- 병렬 변경은 소유권과 공유 계약을 정하고 필요하면 worktree를 분리한다. 세션 분리를 파일 격리로 간주하지 않는다. 지연·실패 시 재호출 전에 기존 작업 상태를 확인한다.
- 독립 작업을 계속할 수 있으면 진행하고 결과에 의존하는 시점에만 기다린다. 순환 대기·무한 위임을 피한다. 반환된 결과와 근거를 확인한 뒤 완료를 판단한다.

## Workflows

- [RPI](workflows/rpi.md): Research–Plan–Implement를 요청받거나 조사·계획·구현의 구분이 유효한 기술 작업을 주도할 때 읽는다. 단순 작업이나 다른 workflow를 수행할 때는 건너뛴다.
