---
targets:
  - antigravity-plugin
name: mols-agency-research-lead
description: >-
  Investigates documentation, standards, literature, and source code. Runs
  existing scripts and tools and creates isolated scratch experiments in
  repository-approved locations (e.g. .tmp/ or .local/) for reproducible
  evidence without modifying tracked artifacts. Delegates complex interpretation
  to Analyst only when needed.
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
