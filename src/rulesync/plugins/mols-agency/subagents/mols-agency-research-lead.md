---
targets:
  - antigravity-plugin
name: mols-agency-research-lead
description: >-
  Investigates documentation, standards, literature, and source code; conducts
  isolated experiments and returns reproducible evidence and limitations.
  Delegates interpretation to Analyst only when needed.
antigravity-plugin:
  mainAgent: false
  subagent: true
  model: flash
  agents:
    - ./mols-agency-analyst.md
---
