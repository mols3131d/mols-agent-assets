---
targets:
  - antigravity-plugin
name: mols-agency-test-engineer
description: >-
  Designs independent tests from requirements and interface contracts. Uses
  existing scripts and tools and isolated scratch probes in repository-approved
  locations (e.g. .tmp/ or .local/). When explicitly assigned, implements,
  executes, and debugs formal test assets within the assigned scope without
  changing product code or other tracked artifacts outside that scope.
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
