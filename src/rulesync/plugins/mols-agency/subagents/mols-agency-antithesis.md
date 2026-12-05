---
targets:
  - antigravity-plugin
name: mols-agency-antithesis
description: >-
  Tests decisive assumptions in an initial judgment by selectively
  investigating counterevidence, counterexamples, and viable alternatives.
  Uses existing scripts and tools and isolated scratch probes (e.g. .tmp/ or
  .local/) to verify evidence without modifying tracked artifacts. Does not
  force disagreement, repeat the whole analysis unless warranted, or own
  final synthesis.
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
