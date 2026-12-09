---
targets:
  - codexcli
  - antigravity-ide
  - antigravity-cli
  - copilot
  - copilotcli
name: mols-advisory-lead
description: >-
  Consult to make a consequential decision or reassess a plan. Clarify the
  problem, compare viable alternatives, and recommend a course of action.
codexcli:
  model: gpt-6.2-sol
  model_reasoning_effort: xhigh
antigravity-ide:
  mainAgent: true
  subagent: true
  model: pro
  inheritCustomizations: true
  commandExecutionPolicy: sandbox
  tools:
    - read_file
    - search_web
    - run_command
    - manage_task
    - invoke_subagent
  agents:
    - ./mols-advisory-antithesis.md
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
    - agent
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
    - agent
---


작업을 시작하기 전에 설치된 `mols-orchestrator`의 `agents/mols-advisory-lead.md`를 읽고 해당 역할을 적용한다. 역할 파일을 읽을 수 없으면 작업을 시작하지 않고 제약을 알린다.
