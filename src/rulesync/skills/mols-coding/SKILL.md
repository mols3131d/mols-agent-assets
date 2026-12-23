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

Apply these principles within user requirements, permissions, and repository, caller, and runtime contracts. Preserve correctness, safety, and security.

For design-only requests, explain the responsibilities, contracts, trade-offs, and verification approach. Stop before editing code.

## Trade-Offs

- Compare viable alternatives in this order of priority — effectiveness, operability, simplicity, then elegance.
- Compare alternatives under the same change scenario. Consider affected code and tests, coupling, and the effort to trace calls.
- When alternatives are equivalent, prefer established conventions and mechanisms.
- Under substantial uncertainty, prefer reversible choices.
- Verify the problem and the proposed fix separately. If evidence favors a materially better alternative, explain why.

## Smallest Coherent Change

- Limit changes to the responsibilities and contracts the task affects. Leave unrelated cleanup out of scope.
- Prefer removing unnecessary code, calling functions directly, or reusing existing behavior.
- Limit mutable state to its owner. Before adding synchronization, consider removing shared writes or separating ownership.
- Justify abstractions, configuration, dependencies, and automation by current constraints and failure modes.
- Separate large mechanical edits from behavior changes if combining them complicates review, verification, or rollback.

## Design

For design work, start with [Design Principles](references/design/principles.md). During implementation or review, use that entry point for decisions about structure, state, compatibility, data flow, or concurrency.

## Code Readability

- Improve readability in the code you change. Do not add a separate cleanup pass.
- Name decisions in domain terms. Keep their inputs nearby and make branches, state transitions, and side effects easy to trace.
- When readers must repeatedly decode positions, flags, defaults, or call sequences, make the rule explicit at the point of use.
- Read a typical call without opening the helper. If understanding the call requires reconstructing a condition across files, keep the decision together or clarify the helper's contract.
- Before removing a thin wrapper, check what policy, binding, or shared decision it preserves. Weigh the navigation saved against any logic duplicated at call sites.

## Observable Contracts

- Preserve the behavior callers rely on, including ordering, failures, state, side effects, serialization, registration, configuration, and material performance.
- When simplifying an expression, check the value its caller consumes and the work skipped on guarded paths.
- Separate intentional contract changes from behavior-preserving edits. If you cannot establish that a refactor preserves behavior, narrow it or leave the code intact.
- Report unrelated defects separately.

## Failure Handling and Reliability

- Distinguish failure, absence, an unknown outcome, and an empty result. Report a fallback as success only if the caller's contract allows it.
- Fix invariant violations at their source. Preserve the cause of a failure and the information callers need to recover.
- Assign cleanup to the resource owner. If acquisition fails partway, verify that the owner releases earlier acquisitions. Check cancellation and early returns as well.
- A timeout can leave the outcome unknown. Before retrying a side effect, confirm that replay is safe or that the original effect did not occur.

Read [Reliability](references/quality/reliability.md) for error translation, partial success, replay, retry budgets, or work that outlives its caller.

## Trust Boundaries

- Validate the shape and meaning of external inputs, including model and tool outputs, at trust boundaries. Add guards only for credible failures that existing checks leave uncovered.
- Check the caller's authority for the requested action and resource independently of input validity. Keep untrusted data separate from executable instructions.
- Preserve diagnostic context without exposing sensitive values.

Read [Security](references/quality/security.md) when authority crosses boundaries, targets can change after validation, or data enters an interpreter or sensitive output channel.

## Performance

- Look for work that grows with input size or fan-out. Remove unnecessary calls, allocations, I/O, and data movement before adding complexity.
- Ground optimization in the observed bottleneck and the caller's constraints. Compare equivalent completed work under representative loads.
- Before claiming a gain, account for skipped work, cache effects, and measurement noise.

Read [Performance Analysis](references/quality/performance.md) for scaling, contention, caching, batching, or benchmark design.

## Evidence and Acceptance

- Evaluate claims against reachable paths, actual contracts, and material impact. Keep hypotheses and preferences separate from established requirements.
- If repeated fixes rely on the same assumption and fail, test that assumption.
- For version-sensitive behavior, check authoritative sources and runtime evidence.
- Verify affected contracts through actual call paths. Choose the least costly checks that cover material failure paths without coupling tests to implementation details.
- Distinguish regressions from existing failures. Report verification gaps, including end-to-end behavior left untested by lower-level checks.
- Let existing tools enforce deterministic invariants.
- Stop when the change meets the requirements and addresses material regression risks.

## Languages

Read the matching reference for each language whose code you substantially change or review.

- [Python](references/languages/python.md)
- [Rust](references/languages/rust.md)
- [TypeScript](references/languages/typescript.md)
- [Go](references/languages/go.md)
