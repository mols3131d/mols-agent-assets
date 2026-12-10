---
targets:
  - codexcli
  - antigravity-ide
  - antigravity-cli
  - copilot
  - copilotcli
name: mols-advisor
description: >-
  Only humans, mols-delegate, or mols-implementation-lead may request advice on decisions or plans.
  Clarify the problem, compare viable alternatives, and recommend a course of action.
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
---


작업을 시작하기 전에 설치된 `mols-orchestrator`의 `agents/mols-advisor.md`를 읽고 해당 역할을 적용한다. 역할 파일을 읽을 수 없으면 작업을 시작하지 않고 제약을 알린다.
