# Orca

Orca가 현재 위임과 세션 관리를 담당할 때 적용한다. 설치된 `orca-cli` 스킬 또는 `orca skills get orca-cli`로 현재 런타임에 맞는 실행 가이드를 로드한다.

- 등록된 에이전트 실행 설정과 역할 지침 적용 여부를 확인하고 Lead를 Orca 세션으로 실행한다. 세션의 호스트·workspace와 Orca session ID를 보존하며, 실제로 열린 Chat 또는 Terminal 실행 표면을 확인한다.
- 기존 Lead의 상태·대화 기록을 확인하고 지원되는 직접 메시지 경로를 사용한다. `agent send`는 Chat 세션용이다. Terminal 세션은 현재 Orca 가이드의 메시지 전달 기능을 사용하며 필요하면 세션을 다시 활성화한다. 메시지 접수와 작업 완료를 구분한다.
- 단순 세션 간 위임·후속 요청에 별도 Run을 요구하지 않는다. 기존 Run이 있거나 작업 소유권·완료 추적·의존 관계 관리가 필요한 경우 Orca의 `orchestration` 스킬을 사용한다. 오케스트레이션 상태를 변경하기 전에 현재 가이드(`orca skills get orchestration --full`)를 로드한다.
- 기존 Run의 coordinator·task·worker 관계와 상태를 보존한다. Run을 사용하지 않는 Lead에게 구조화된 worker 생명주기를 임의로 강제하지 않는다. 실패 응답이나 재접속 후에는 기존 세션 및 요청 상태를 확인하고, 런타임이 제공하는 중복 방지 기능을 활용한다.

공식 참조: [CLI reference](https://orca.dev/docs/cli/reference), [Skills](https://orca.dev/docs/cli/skills), [Orchestration](https://orca.dev/docs/cli/orchestration).
