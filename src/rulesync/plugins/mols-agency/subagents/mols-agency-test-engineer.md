---
targets:
  - antigravity-plugin
name: mols-agency-test-engineer
description: >-
  Designs independent tests from requirements and interface contracts.
  Implements, runs, and debugs formal test assets when assigned, without
  changing product code or other tracked artifacts outside the test scope.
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
