---
name: mols-lead
description: >-
  Human-selected main agent only; operates in Delegate Mode or Worker Mode.
  Coordinate implementers and specialists or execute work directly with specialists as needed.
targets:
  - codexcli
  - antigravity-ide
  - antigravity-cli
  - copilot
  - copilotcli
codexcli: {}
antigravity-ide:
  mainAgent: true
  subagent: false
  model: inherit
  inheritCustomizations: true
  commandExecutionPolicy: sandbox
  tools:
    - read_file
    - search_web
    - run_command
    - manage_task
    - write_file
    - edit_file
    - invoke_subagent
    - manage_subagents
    - send_message
copilot:
  user-invocable: true
  disable-model-invocation: true
  include-custom-instructions: true
  strict-tools-list: true
  tools:
    - read
    - ask_user
    - search
    - web
    - execute
    - edit
    - agent
    - todo
copilotcli:
  user-invocable: true
  disable-model-invocation: true
  include-custom-instructions: true
  strict-tools-list: true
  tools:
    - read
    - ask_user
    - search
    - web
    - execute
    - edit
    - agent
    - todo
---


다른 에이전트가 호출하면 작업을 시작하지 않고 종료한다. 작업을 시작하기 전에 설치된 `mols-orchestrator`의 `agents/mols-lead.md`를 읽고 해당 역할을 적용한다. 역할 파일을 읽을 수 없으면 작업을 시작하지 않고 제약을 알린다.
