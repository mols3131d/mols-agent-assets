# Provider Mapping

[Agency Spec](spec.md) · [Rulesync v43.18.0](https://github.com/dyoshikawa/rulesync/tree/v43.18.0/src/features/subagents)

## Projection

일반 Rulesync Subagent 자산을 `src/rulesync/subagents/`에서 소비한다. 별도 plugin·manifest·배포 엔진은 사용하지 않는다. Rulesync 입력 루트에 필요한 자산을 가져와 subagents feature를 생성한다. 프로젝트·사용자 설정은 소비자가 관리한다.

| Provider | Targets | Project output |
| --- | --- | --- |
| Codex | `codexcli` | `.codex/agents/*.toml` |
| Antigravity | `antigravity-ide`, `antigravity-cli` | `.agents/agents/*.md` |
| Copilot | `copilot`, `copilotcli` | `.github/agents/*.agent.md` |

Antigravity 두 target은 공유 파일을 생성하며 Rulesync가 IDE→CLI 섹션을 병합하므로 같은 설정을 IDE 섹션 한 곳에서 관리한다. Copilot 두 target은 동일 경로를 별도로 생성하므로 공통으로 지원되는 동일한 값으로 유지한다. 생성 순서에 따른 drift를 검증한다. 루트 rulesync.jsonc와 기존 자산을 변경하지 않는다.

## Codex

[Native custom agents](https://developers.openai.com/codex/subagents/) · [Configuration reference](https://developers.openai.com/codex/config-reference/) · [Pinned adapter](https://github.com/dyoshikawa/rulesync/blob/v43.18.0/src/features/subagents/codexcli-subagent.ts)

Rulesync의 `codexcli` 섹션에서 문서화된 스칼라 `model`·`model_reasoning_effort`를 사용한다. 연구·자문의 모델은 문서상 모델 ID에 기반한 초기 설정이며 실제 가용성과 비용·품질을 비교한다. 나머지는 상위 모델·추론을 상속하거나 역할별 effort를 적용한다.

Custom Agent는 `sandbox_mode`를 지정할 수 있으나 부모의 현재 권한 override가 우선할 수 있다. 모든 역할의 격리 실증을 보존하기 위해 초기에는 부모 Sandbox·권한·MCP를 상속한다. `read-only` 일괄 적용이나 별도 Permission Profile은 추가하지 않는다. `agents.enabled`는 세션 설정이며 개별 Agent의 차단으로 보장하지 않는다. Specialist 하위 호출과 Delegate 위임 금지는 행동 계약으로 유지한다. 실제 권한 부족·위반 사례에서 필요한 최소 네이티브 변경을 검토한다.

**Pinned generator limitation:** 43.18.0의 `stringifyCodexCliSubagentToml`은 나머지 TOML을 직렬화한 뒤 `developer_instructions`를 추가한다. 중첩 TOML table이 출력되면 뒤의 지침 키가 마지막 table 소속이 될 위험이 있다. `features`, `agents`, `skills.config` 같은 중첩 설정은 실제 생성 결과에서 최상위 지침 위치를 확인하거나 생성기가 수정되기 전에는 이 자산에 추가하지 않는다. 구조적으로 표현할 수 없는 권한·호출 차단을 보장하지 않는다.

Delegate/Implementation Lead의 논리적 Main Agent 진입은 소비자가 현재 사용자 대면 세션에 해당 자산의 본문을 명시적으로 적용해 시작한다. 이는 수동 역할 활성화이며 네이티브 Custom Main Agent 등록이나 developer-level 권한을 보장하지 않는다. Delegate를 spawn해 진입을 흉내 내지 않는다. 별도 진입 Skill이나 실행기를 만들지 않는다. Custom Agent 등록만으로 Main 전용 진입이나 하위 호출 차단·직접 대화가 제공된다고 가정하지 않는다. 직접 연구·자문·검증 대화, 특정 세션 재개, 지원되는 도구 제한과 병렬 실행은 실제 클라이언트에서 검증한다.

## Antigravity

[Custom subagents](https://antigravity.google/docs/subagents/) · [Hooks tool reference](https://antigravity.google/docs/hooks/) · [Changelog](https://antigravity.google/changelog) · [Pinned adapter](https://github.com/dyoshikawa/rulesync/blob/v43.18.0/src/features/subagents/antigravity-shared-subagent.ts)

`mainAgent`·`subagent`·`model`·`tools`·`commandExecutionPolicy`로 진입·호출·모델·도구·명령 정책을 표현한다. `agents`는 CLI v1.1.27에 추가된 agent-relative 의존성 선언이다. 호출 allowlist로 강제된다고 가정하지 않는다. `inheritCustomizations: true`로 프로젝트 Rule·Hook·MCP를 보존하되 상속 Agent 노출과 도구 접근의 경계는 검증한다.

Delegate는 Main 전용이며 Implementation Lead는 Main/Subagent 양쪽이다. Research·Advisory Lead는 Human의 독립 연구·자문 세션 시작을 지원하기 위해 네이티브 `mainAgent: true`로 매핑한다. 논리적 Main Agent는 아니다. Verification Lead는 `mainAgent: false`로 두고 활성 Subagent 대화에서 Human 직접 소통을 지원한다. 해당 경로가 불충분할 경우 네이티브 선택 노출의 필요성을 검증한다. Specialist는 Main 선택 및 하위 위임 도구를 제외한다.

직접 파일 편집 도구는 Implementation Lead·Implementation Assistant·Test Engineer에 한정한다. 그 외 역할은 행정·실증·기존 검증 명령에 필요한 shell을 유지하고 격리된 임시 실험을 수행한다. 직접 편집 제한이 shell을 통한 변경까지 차단한다는 의미는 아니다. 순수 검토에 별도 변경 권한이 필요한 경우 소비자의 명시적 권한 설정 또는 구현 역할에 위임하는 방식으로 처리한다. `sandbox`·상위 권한 상속·호출 Workspace(격리 worktree 등)를 활용하되 경로별 쓰기 제한이나 승인까지 보장하지 않는다. 네이티브 `send_message`와 세션의 idle/re-awaken은 기존 Lead 세션 재사용 후보이며 실제 호출 관계·관리 도구·충돌·권한을 검증한다. Research↔Advisory의 논리적 상호 호출과 정적 의존성 그래프를 구분한다. Advisory→Research만 명시하고 Research→Advisory는 ambient Agent 상속과 제한된 호출 계약으로 표현해 선언 의존성을 비순환으로 유지한다. 상속 호출을 지원하지 않으면 한계를 반환하고 런타임 검증에서 확인한다.

## Copilot

[Custom agents configuration](https://docs.github.com/en/copilot/reference/custom-agents-configuration) · [VS Code reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference) · [CLI reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference) · [Pinned IDE adapter](https://github.com/dyoshikawa/rulesync/blob/v43.18.0/src/features/subagents/copilot-subagent.ts) · [Pinned CLI adapter](https://github.com/dyoshikawa/rulesync/blob/v43.18.0/src/features/subagents/copilotcli-subagent.ts)

`tools`에 문서화된 read/search/web/execute/edit/agent/todo 별칭 중 필요한 것만 제공한다. 직접 edit는 Implementation Lead·Implementation Assistant·Test Engineer에 한정하고 Delegate는 agent·todo를 유지한다. 다른 역할은 execute를 통한 격리 실험이 가능하지만 정식 산출물 변경은 허용 범위를 따른다. Specialist에는 agent를 부여하지 않는다. Human 직접 소통 역할에 `ask_user`를 명시하되 Subagent 실행 시 사용할 수 없을 수 있다. IDE·CLI 모두 `strict-tools-list: true`를 작성하여 CLI에서 명시 목록 밖 기본 도구의 자동 추가를 제한한다. VS Code harness의 변환은 이를 전달하지 않을 수 있으므로 실제 강제를 별도로 확인한다. CLI의 `include-custom-instructions: true`를 통해 프로젝트 지침을 유지한다. VS Code의 Copilot harness 변환에서 해당 필드가 전달되지 않을 수 있으므로 실제 상속을 확인한다. 프로젝트 MCP는 설치된 이름·권한에 따라 필요한 도구를 소비자가 추가한다.

`user-invocable: true`는 다섯 Lead/Delegate의 Human 직접 선택을 위한 네이티브 노출이다. 논리적 Main Agent는 Delegate와 Implementation Lead뿐이다. Delegate에 `disable-model-invocation: true`, 다른 역할에는 false를 설정한다. Specialist는 `user-invocable: false`로 숨긴다. CLI에서 이 값의 실제 강제와 `infer` 호환성을 확인한다. Copilot harness는 VS Code Local 전용 `agents` allowlist를 지원하지 않으므로 사용하지 않는다. 호출 관계는 필요한 행동 계약으로 보존한다.

연구는 중급, 자문은 고성능 모델을 초기 선호 설정으로 사용한다. 모델·추론 자원은 Source가 정본이며 가용 모델 ID·계정·플랜과 실제 비용·품질을 확인한다. IDE `reasoning-effort`와 CLI `reasoningEffort`는 철자가 다르고 공유 출력 경로에서 상충하므로 별도 검증 전 강제하지 않는다. 모델/추론 강도는 네이티브 설정으로 조정한다. OS sandbox·권한·MCP 설정은 상위 세션과 소비 프로젝트가 소유한다. 직접 선택, 실제 중첩 호출·비동기 실행·직접 대화와 tool allowlist의 강제 여부를 확인한다.

## Dogfooding

기존 Rulesync 소비 방식으로 자산을 가져오고 한 타깃씩 생성한다. 생성 결과의 지침·필드·파일 발견을 확인한 뒤 작은 범위의 작업부터 사용한다. Antigravity와 Copilot에서는 지원되는 직접 선택을, Codex에서는 위의 수동 진입을 사용한다. 소비 프로젝트 설정과 권한은 변경하지 않고 사용자가 허용한 환경에서 시작한다. 직렬화·등록에 실패하거나 필요한 권한을 확보하지 못한 경로는 사용 가능한 것으로 간주하지 않는다.

| 대표 작업 | 관찰할 결과 |
| --- | --- |
| 단일 수정 및 테스트 | Implementation Lead의 직접 수행, 변경 범위와 통합 책임 |
| 독립 리뷰 및 결함 수정 | Verification Lead 직접 호출, 근거·수정 요청 반환, 재검증 |
| 분리 가능한 보조 작업 | 부모가 실제로 자체 작업을 계속하는지, 변경 충돌·통합 비용 |
| 복수 작업 및 독립 조사·자문 | Delegate의 필요 기반 확장, 불필요한 호출, 직접 소통과 순환 대기 |

실제 발생한 문제만 재현 가능한 요청·타깃/버전·관찰 결과·기대 동작과 함께 기존 Issue 또는 PR에 남긴다. 역할·프로바이더별 정본에서 최소 수정하고 같은 요청으로 재확인한다. 별도 평가 인프라와 고정 실행 절차는 반복 필요성이 확인되기 전에는 만들지 않는다. 관찰되지 않은 기능은 미검증으로 남긴다.

## Acceptance

- 다섯 타깃별 변환, 최상위 필드 및 본문 보존, 공유 파일 생성 순서 정합성, 네이티브 등록·발견.
- Delegate/Implementation의 팀 진입, 담당 Lead의 Human 직접 소통, Delegate 하위 호출 금지, specialist 선택·하위 위임 제한, 선언 밖 호출과 상속.
- Implementation → Verification 직접 호출·반환·재검증, 수평 확장 및 Research/Advisory 상호 호출의 순환 대기 방지.
- Assistant와 부모의 실제 동시 진행, 변경 소유권·격리, 보호 파일과 임시 실험 권한, 실패 및 미완료 노출.
- 모델/추론의 실제 적용, 비용·처리량·지연시간·품질 비교. 검증하지 않은 경계는 기술적으로 강제된 것으로 표현하지 않는다.
