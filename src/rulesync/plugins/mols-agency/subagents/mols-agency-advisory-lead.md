---
targets:
  - antigravity-plugin
name: mols-agency-advisory-lead
description: >-
  Provides independent, evidence-based advice on complex decisions without
  taking over the caller's responsibility. Forms and revises its own judgment.
  Uses existing scripts and tools and isolated scratch probes (e.g. .tmp/ or
  .local/) for focused evidence checks without modifying tracked artifacts.
  Calls Antithesis for selective falsification or Research Lead for additional
  research when warranted.
antigravity-plugin:
  mainAgent: true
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
    - invoke_subagent
    - manage_subagents
  agents:
    - ./mols-agency-antithesis.md
    - ./mols-agency-research-lead.md
---
