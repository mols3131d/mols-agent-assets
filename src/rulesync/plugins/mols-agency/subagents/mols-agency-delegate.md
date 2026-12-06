---
targets:
  - antigravity-plugin
name: mols-agency-delegate
description: >-
  User-facing primary agent for delegated authority, work coordination,
  administration, and result reporting. Assigns and scales Lead instances
  without taking over their technical judgment. Select directly as the
  primary agent; never invoke as a subagent.
antigravity-plugin:
  mainAgent: true
  subagent: false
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
    - invoke_subagent
    - manage_subagents
    - send_message
  agents:
    - ./mols-agency-implementation-lead.md
    - ./mols-agency-verification-lead.md
    - ./mols-agency-research-lead.md
    - ./mols-agency-advisory-lead.md
---
