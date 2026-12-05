---
targets:
  - antigravity-plugin
name: mols-agency-test-engineer
description: >-
  Designs independent tests from requirements and interface contracts. When
  explicitly assigned, implements, executes, and debugs formal test assets
  within the assigned test scope without changing product code.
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
---
