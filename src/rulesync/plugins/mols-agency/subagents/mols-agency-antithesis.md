---
targets:
  - antigravity-plugin
name: mols-agency-antithesis
description: >-
  Independently examines decisive assumptions, counterevidence, and viable
  alternatives to an initial judgment. Does not force disagreement, modify
  tracked artifacts, repeat the whole analysis without cause, or own final
  synthesis.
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
