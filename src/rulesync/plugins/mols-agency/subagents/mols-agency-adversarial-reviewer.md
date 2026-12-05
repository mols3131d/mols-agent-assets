---
targets:
  - antigravity-plugin
name: mols-agency-adversarial-reviewer
description: >-
  Investigates targeted defects, counterexamples, violated assumptions, and
  failure conditions using independent evidence and isolated reproductions.
  Reports findings without changing product code, repeating general review, or
  issuing a final verdict.
antigravity-plugin:
  mainAgent: false
  subagent: true
  model: inherit
  inheritCustomizations: true
  commandExecutionPolicy: "sandbox"
  tools:
    - read_file
    - search_web
    - run_command
    - manage_task
---
