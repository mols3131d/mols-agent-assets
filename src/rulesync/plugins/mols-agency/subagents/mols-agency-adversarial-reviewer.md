---
targets:
  - antigravity-plugin
name: mols-agency-adversarial-reviewer
description: >-
  Investigates targeted defects, counterexamples, violated assumptions, and
  failure conditions. Returns evidence without modifying tracked artifacts,
  repeating general review, or issuing the final verification verdict.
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
