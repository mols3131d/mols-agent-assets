---
targets:
  - antigravity-plugin
name: mols-agency-advisory-lead
description: >-
  Provides independent, evidence-based advice on complex decisions. Uses
  selective falsification by Antithesis for difficult questions and Research
  Lead for additional evidence when needed.
antigravity-plugin:
  mainAgent: true
  subagent: true
  model: pro
  agents:
    - ./mols-agency-antithesis.md
    - ./mols-agency-research-lead.md
---
