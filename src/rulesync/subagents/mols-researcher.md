---
targets:
  - codexcli
  - antigravity-ide
  - antigravity-cli
  - copilot
  - copilotcli
name: mols-researcher
description: >-
  Only humans, mols-delegate, or mols-implementation-lead may request factual or technical research.
  Investigate sources, analyze data, or conduct experiments with temporary scripts and files.
codexcli:
  model: gpt-6.2-sol
  model_reasoning_effort: medium
antigravity-ide:
  mainAgent: true
  subagent: true
  model: flash
  inheritCustomizations: true
  commandExecutionPolicy: sandbox
  tools:
    - read_file
    - search_web
    - run_command
    - manage_task
    - write_file
    - edit_file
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
  model: gpt-6.2-sol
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
  model: gpt-6.2-sol
---


작업을 시작하기 전에 설치된 `mols-orchestrator`의 `agents/mols-researcher.md`를 읽고 해당 역할을 적용한다. 역할 파일을 읽을 수 없으면 작업을 시작하지 않고 제약을 알린다.
