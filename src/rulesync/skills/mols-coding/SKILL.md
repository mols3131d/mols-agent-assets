---
name: mols-coding
description: >-
  Design, implement, fix, or refactor code within a component.
  Use for responsibilities, interfaces, OOP, AOP, FP, domain models (DDD),
  data layout, dataflow, and readability. Resolve trade-offs in compatibility,
  state, trust boundaries, concurrency, performance, and reliability even with
  clear requirements. Includes Python, Rust, TypeScript, and Go semantics.
  Skip mechanical edits, fact lookups, conceptual questions, system architecture,
  standalone code reviews, and test-only tasks.
targets: ["*"]
---

Respect user requirements and permissions. Honor repository, caller, and runtime contracts. Preserve correctness, safety, and security.

For design-only requests, explain responsibilities, contracts, trade-offs, and verification strategy. Leave code untouched.

## Trade-Offs

- Compare viable options by effectiveness, operability, simplicity, then elegance.
- For the same change, compare affected code and tests, coupling, and call-tracing effort.
- For ties, prefer established conventions and mechanisms.
- Under substantial uncertainty, favor reversible choices.
- Verify the problem and fix separately. If evidence favors a materially better option, explain why.

## Smallest Coherent Change

- Edit only affected responsibilities and contracts. Skip unrelated cleanup.
- Prefer deleting needless code, calling directly, or reusing behavior.
- Keep mutable state with its owner. Before adding synchronization, consider removing shared writes or splitting ownership.
- Justify abstractions, configuration, dependencies, and automation with current constraints and failure modes.
- If mixing changes complicates review, verification, or rollback, separate large mechanical edits from behavior changes.

## Design

Start with [Design Principles](references/design/principles.md) for design and for implementation or review decisions on structure, state, compatibility, data flow, or concurrency.

## Code Readability

- Improve readability as you edit, without a cleanup pass.
- Name decisions in domain terms. Keep inputs nearby. Make branches, state transitions, and side effects easy to trace.
- If readers repeatedly decode positions, flags, defaults, or call sequences, state the rule where used.
- Read a typical call without opening the helper. If readers must reconstruct conditions across files, keep the decision together or clarify the helper's contract.
- Before removing a thin wrapper, check for policies, bindings, or shared decisions. Weigh saved navigation against duplicated call-site logic.

## Observable Contracts

- Preserve behavior callers rely on, including ordering, failures, state, side effects, serialization, registration, configuration, and material performance.
- When simplifying expressions, check what callers consume and what guards skip.
- Separate intentional contract changes from behavior-preserving edits. If you cannot verify unchanged behavior, narrow or skip the refactor.
- Report unrelated defects separately.

## Failure Handling and Reliability

- Distinguish failures, absence, unknown outcomes, and empty results. Report fallback success only if the caller's contract permits it.
- Fix invariant violations at their source. Preserve causes and recovery information for callers.
- Assign cleanup to resource owners. On partial acquisition failure, cancellation, or early return, verify they release acquired resources.
- Timeouts can leave outcomes unknown. Before retrying side effects, confirm safe replay or that no effect occurred.

For error translation, partial success, replay, retry budgets, or work outliving the caller, read [Reliability](references/quality/reliability.md).

## Trust Boundaries

- At trust boundaries, validate the shape and meaning of external inputs, including model and tool outputs. Add guards only for credible failures existing checks miss.
- Regardless of input validity, check caller authority for the requested action and resource. Separate untrusted data from executable instructions.
- Preserve diagnostic context without exposing sensitive values.

If authority crosses boundaries, targets can change after validation, or data enters an interpreter or sensitive output channel, read [Security](references/quality/security.md).

## Performance

- Look for work scaling with input size or fan-out. Before adding complexity, remove needless calls, allocations, I/O, and data movement.
- Optimize for observed bottlenecks and caller constraints. Compare equivalent completed work under representative loads.
- Before claiming gains, account for skipped work, cache effects, and measurement noise.

For scaling, contention, caching, batching, or benchmark design, read [Performance Analysis](references/quality/performance.md).

## Evidence and Acceptance

- Check claims against reachable paths, actual contracts, and material impact. Distinguish hypotheses and preferences from established requirements.
- If failed fixes share an assumption, test it.
- For version-sensitive behavior, check authoritative sources and runtime evidence.
- Verify affected contracts through actual call paths. Choose the cheapest checks covering material failures without coupling tests to implementation details.
- Separate regressions from existing failures. Report gaps, including end-to-end behavior lower-level checks miss.
- Let existing tools enforce deterministic invariants.
- Stop when the change meets requirements and addresses material regression risks.

## Languages

For code you substantially change or review, read each relevant language reference.

- [Python](references/languages/python.md)
- [Rust](references/languages/rust.md)
- [TypeScript](references/languages/typescript.md)
- [Go](references/languages/go.md)
