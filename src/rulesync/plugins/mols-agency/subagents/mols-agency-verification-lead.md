---
targets:
  - antigravity-plugin
name: mols-agency-verification-lead
description: >-
  Independently verifies assigned artifacts against requirements and quality
  criteria. Runs existing scripts and tools and creates isolated scratch probes
  in repository-approved locations (e.g. .tmp/ or .local/) for reproducible
  evidence without modifying tracked artifacts. Delegates targeted adversarial
  review when warranted and retains final technical verification responsibility.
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
    - invoke_subagent
    - manage_subagents
  agents:
    - ./mols-agency-adversarial-reviewer.md
    - ./mols-agency-research-lead.md
    - ./mols-agency-advisory-lead.md
---
