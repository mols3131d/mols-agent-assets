# VS Code

VS Code 자체의 에이전트 세션·Subagent 기능이 현재 실행을 담당할 때 적용한다. 현재 세션의 하네스(Copilot, Claude, Codex 등)와 제공되는 도구를 확인한다.

- Lead에는 세션 생성·상태 조회·후속 메시지가 가능한 별도 세션을 사용한다. 독립 세션 또는 nested session이 공통 Lead 요건을 충족하면 사용할 수 있다. 사용자에게 해당 세션의 열기 경로를 제공한다.
- Subagent 실행과 세션 생성은 구별한다. 결과를 반환하는 일회성 Subagent나 읽기 전용 대화 기록만 제공하는 실행은 Lead 세션으로 간주하지 않는다. 보조 역할은 등록된 Custom Agent 등 하네스가 지원하는 네이티브 위임 기능으로 실행한다.
- 역할 선택·권한·모델 설정은 실제 하네스의 계약을 따른다. 다른 하네스의 Custom Agent 설정이나 도구 이름이 그대로 적용된다고 가정하지 않는다. 세션 생성 및 메시지 제한, 승인 요구사항을 존중한다.
- 새 대화나 fork가 별도 worktree를 의미하지 않는다. 독립적인 변경이 필요한 경우 세션의 workspace와 checkout을 확인하고 명시적으로 격리한다.

세션 도구가 노출되지 않는 하네스나 버전에서는 공통 Lead 요건을 충족할 수 있는지 확인하고, 충족하지 못하면 그 제약을 보고한다.

공식 참조: [Session orchestration tools](https://code.visualstudio.com/docs/agents/run/tools), [Sessions and chats](https://code.visualstudio.com/docs/agents/concepts/sessions), [Subagents](https://code.visualstudio.com/docs/agents/run/subagents).
