---
name: mols-implementation-guidance
description: >-
  Resolve ambiguous code-level implementation trade-offs involving compatibility
  contracts, state modeling, failure or trust boundaries, concurrency,
  performance bottlenecks, or Python/Rust runtime semantics. Skip routine
  feature work or bug fixes with clear requirements, fact lookups, conceptual
  questions, and tasks covered by architecture, OOP/AOP, code review, testing,
  or readability refactoring skills.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
---

Apply only material guidance. User requirements, correctness, safety, security, permissions, and repository, caller, and runtime contracts take precedence.

## Trade-Offs

- Rank viable alternatives by effectiveness → operability → simplicity → elegance.
- When alternatives are equivalent, prefer established conventions and mechanisms.
- Under substantial uncertainty, prefer reversible choices.
- Evaluate proposed remedies independently of the claims they address.
- When evidence favors a materially better alternative, challenge existing designs or proposals.

## Smallest Coherent Change

- Minimize changed concepts, owners, and contract surface, not LOC.
- Prefer deletion, directness, and reuse.
- Avoid layers that obscure flow or ownership without meaningful invariants or reuse.
- Judge maintainability by coupling, mutable-state scope, and the cost of tracing, changing, and diagnosing code.
- Justify abstractions, configuration, dependencies, and automation by net benefit to current needs.
- When combining large mechanical refactors with functional changes impairs review, verification, or rollback, separate them.

## Data and State Modeling

- Match representations to domain semantics, invariants, and access patterns.
- Prefer structures that constrain invalid states over repeated branching and synchronization.

## Observable Contracts

- Preserve caller contracts and observable behavior, including ordering, failures, state, side effects, serialization, registration, configuration, and material performance.
- Avoid unrelated cleanup.
- Make intentional contract changes explicit.

## Failure and Trust Boundaries

- When callers depend on the distinction, distinguish failure, absence, unknown, and empty.
- Use success-shaped fallbacks only when permitted by the contract.
- Preserve diagnostic and recovery context.
- Handle legitimate failures.
- Fix invariant violations at their source rather than masking them.
- Validate material input shape and semantics at trust boundaries, including model and tool inputs.
- Justify safeguards by credible failure modes.
- Avoid speculative guards and redundant checks of established invariants.
- When converting text into code, commands, or privileged actions, separate trust from execution authority.

## Operational Complexity

- Introduce operational mechanisms only for concrete constraints or failure models.
- Retry side effects only when safe through idempotency or reconciliation.
- Before adding concurrency controls, consider eliminating shared mutable state or separating ownership.

## Performance

- Ground optimization in actual constraints and bottlenecks.
- Before adding complexity, remove unnecessary work, indirection, allocations, I/O, and data movement.
- Compare representative workloads under equivalent conditions.
- Before claiming measured gains, account for skipped work, cache effects, and noise.

## Review Signal

- Prioritize material defects and regressions.
- Distinguish introduced defects from pre-existing issues.
- Do not manufacture findings or demand perfection from a sufficient improvement.

## Evidence and Acceptance

- Distinguish facts, inferences, hypotheses, risks, preferences, and proposals.
- Evaluate claims against evidence, reachability, actual contracts, and material impact.
- Do not turn unsupported claims or optional proposals into requirements.
- When fixes sharing a premise repeatedly fail, prefer evidence that tests the premise over another fix.
- For version-sensitive behavior, prefer current authoritative sources and runtime evidence.
- Use the least costly sufficient verification of changed contracts and material failure paths.
- Tests should detect contract violations without unnecessary coupling to implementation.
- Do not treat lower-level success as end-to-end acceptance.
- Let existing tools enforce deterministic invariants rather than duplicating instructions.
- Stop when substantive requirements and material regression risks are addressed.

## References

Read a reference only when that language's semantics or runtime behavior materially affect the task. Skip it if already in context or unrelated.

- [Python Guidance](references/python.md): Python semantics or runtime behavior.
- [Rust Guidance](references/rust.md): Rust semantics or runtime behavior.
