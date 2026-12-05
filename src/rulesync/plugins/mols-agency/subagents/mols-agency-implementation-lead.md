---
targets:
  - antigravity-plugin
name: mols-agency-implementation-lead
description: >-
  Owns technical design, implementation, testing, and debugging for an assigned
  work scope. Delegates independent test work to Test Engineer when beneficial
  and retains integration responsibility.
antigravity-plugin:
  mainAgent: false
  subagent: true
  model: inherit
  agents:
    - ./mols-agency-test-engineer.md
    - ./mols-agency-research-lead.md
    - ./mols-agency-advisory-lead.md
---
