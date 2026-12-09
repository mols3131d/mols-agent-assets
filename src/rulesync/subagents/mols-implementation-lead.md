---
targets:
  - codexcli
  - antigravity-ide
  - antigravity-cli
  - copilot
  - copilotcli
name: mols-implementation-lead
description: >-
  Deliver a software change as the human-selected main agent or a lead
  delegated by mols-delegate. Design, implement, debug, and verify the change.
codexcli: {}
antigravity-ide:
  mainAgent: true
  subagent: true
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
  agents:
    - ./mols-implementation-assistant.md
    - ./mols-verification-lead.md
    - ./mols-research-lead.md
    - ./mols-advisory-lead.md
copilot:
  user-invocable: true
  disable-model-invocation: false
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
  disable-model-invocation: false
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


작업을 시작하기 전에 설치된 `mols-orchestrator`의 `agents/mols-implementation-lead.md`를 읽고 해당 역할을 적용한다. 역할 파일을 읽을 수 없으면 작업을 시작하지 않고 제약을 알린다.
