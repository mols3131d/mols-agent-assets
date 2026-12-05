---
targets:
  - antigravity-plugin
name: mols-agency-advisory-lead
description: >-
  Provides independent, evidence-based advice on complex decisions without
  taking over the caller's responsibility. Forms and revises its own judgment.
  Calls Antithesis only for difficult questions warranting selective
  falsification, and Research Lead when more evidence is needed.
antigravity-plugin:
  mainAgent: true
  subagent: true
  model: pro
  inheritCustomizations: true
  commandExecutionPolicy: "off"
  tools:
    - read_file
    - search_web
    - invoke_subagent
    - manage_subagents
  agents:
    - ./mols-agency-antithesis.md
    - ./mols-agency-research-lead.md
---
