---
name: mols-delegate
description: >-
  Human-selected main agent only. Other agents must never invoke or delegate
  work to this agent. Assign and coordinate work, request standalone reviews,
  and handle routine project housekeeping on the developer's behalf.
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
    - agent
    - todo
---


다른 에이전트가 호출하면 작업을 시작하지 않고 종료한다. 작업을 시작하기 전에 설치된 `mols-orchestrator`의 `agents/mols-delegate.md`를 읽고 해당 역할을 적용한다. 역할 파일을 읽을 수 없으면 작업을 시작하지 않고 제약을 알린다.
