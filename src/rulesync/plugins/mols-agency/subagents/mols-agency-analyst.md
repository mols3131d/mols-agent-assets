---
targets:
  - antigravity-plugin
name: mols-agency-analyst
description: >-
  Analyzes, interprets, and evaluates research results assigned by Research
  Lead. Returns evidence and limitations without modifying tracked artifacts
  or taking over research or final decision responsibility.
antigravity-plugin:
  mainAgent: false
  subagent: true
  model: pro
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
