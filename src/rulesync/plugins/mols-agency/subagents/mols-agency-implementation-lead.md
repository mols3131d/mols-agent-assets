---
targets:
  - antigravity-plugin
name: mols-agency-implementation-lead
description: >-
  Owns design, implementation, testing, and debugging within an assigned work
  scope. Delegates independent test work only when useful and retains
  integration responsibility.
antigravity-plugin:
  mainAgent: false
  subagent: true
  model: inherit
  inheritCustomizations: true
  commandExecutionPolicy: "sandbox"
  tools:
    - read_file
    - search_web
    - write_file
    - edit_file
    - run_command
    - manage_task
    - invoke_subagent
    - manage_subagents
  agents:
    - ./mols-agency-test-engineer.md
    - ./mols-agency-research-lead.md
    - ./mols-agency-advisory-lead.md
---
