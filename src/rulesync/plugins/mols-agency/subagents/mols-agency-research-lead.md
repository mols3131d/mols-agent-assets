---
targets:
  - antigravity-plugin
name: mols-agency-research-lead
description: >-
  Investigates facts and gathers reproducible evidence without modifying
  tracked artifacts. Delegates interpretation to Analyst when a separate
  analysis context is useful.
antigravity-plugin:
  mainAgent: false
  subagent: true
  model: flash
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
    - ./mols-agency-analyst.md
---
