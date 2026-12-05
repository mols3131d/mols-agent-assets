---
targets:
  - antigravity-plugin
name: mols-agency-adversarial-reviewer
description: >-
  Investigates targeted defects, counterexamples, violated assumptions, and
  failure conditions. Uses existing scripts and tools and creates isolated
  scratch reproductions in repository-approved locations (e.g. .tmp/ or
  .local/) without modifying tracked artifacts. Reports reproducible findings
  without repeating general review or issuing a final verdict.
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
