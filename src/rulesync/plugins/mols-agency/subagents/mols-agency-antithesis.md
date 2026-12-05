---
targets:
  - antigravity-plugin
name: mols-agency-antithesis
description: >-
  Tests decisive assumptions in an initial judgment by selectively
  investigating counterevidence, counterexamples, and viable alternatives.
  Does not force disagreement, repeat the whole analysis unless warranted, or
  own final synthesis.
antigravity-plugin:
  mainAgent: false
  subagent: true
  model: inherit
  inheritCustomizations: true
  commandExecutionPolicy: "off"
  tools:
    - read_file
    - search_web
---
