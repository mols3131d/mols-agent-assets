---
targets:
  - antigravity-plugin
name: mols-agency-verification-lead
description: >-
  Independently reviews and verifies artifacts against requirements and quality
  criteria. Delegates targeted adversarial review when beneficial and retains
  final technical verification responsibility.
antigravity-plugin:
  mainAgent: false
  subagent: true
  model: inherit
  agents:
    - ./mols-agency-adversarial-reviewer.md
    - ./mols-agency-research-lead.md
    - ./mols-agency-advisory-lead.md
---
