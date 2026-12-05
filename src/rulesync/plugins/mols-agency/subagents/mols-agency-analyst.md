---
targets:
  - antigravity-plugin
name: mols-agency-analyst
description: >-
  Analyzes and evaluates research results when Research Lead delegates a
  complex analytical task. Uses existing scripts and tools and isolated
  scratch computations (e.g. .tmp/ or .local/) to verify evidence without
  modifying tracked artifacts. Identifies uncertainty and limitations without
  taking over research or final decision responsibility.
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
