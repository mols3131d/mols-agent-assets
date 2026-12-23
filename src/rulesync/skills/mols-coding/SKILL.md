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

Apply principles within user requirements, permissions, repository, caller, and runtime contracts. Preserve correctness, safety, security.

For design-only requests, explain responsibilities, contracts, trade-offs, verification approach. Stop before editing code.

## Trade-Offs

- Compare viable alternatives by priority — effectiveness, operability, simplicity, then elegance.
- Compare alternatives under same change scenario. Consider affected code and tests, coupling, call-tracing effort.
- When alternatives equivalent, prefer established conventions and mechanisms.
- Under substantial uncertainty, prefer reversible choices.
- Verify problem and proposed fix separately. If evidence favors materially better alternative, explain why.

## Smallest Coherent Change

- Limit changes to affected responsibilities and contracts. Exclude unrelated cleanup.
- Prefer removing unnecessary code, calling functions directly, or reusing existing behavior.
- Limit mutable state to owner. Before adding synchronization, consider removing shared writes or separating ownership.
- Justify abstractions, configuration, dependencies, automation by current constraints and failure modes.
- Separate large mechanical edits from behavior changes if combining complicates review, verification, or rollback.

## Design

For design work, start with [Design Principles](references/design/principles.md). During implementation or review, use same entry point for structure, state, compatibility, data flow, or concurrency decisions.

## Code Readability

- Improve readability in changed code. Do not add separate cleanup pass.
- Name decisions in domain terms. Keep inputs nearby. Make branches, state transitions, side effects easy to trace.
- When readers repeatedly decode positions, flags, defaults, or call sequences, make rule explicit at point of use.
- Read typical call without opening helper. If understanding requires reconstructing condition across files, keep decision together or clarify helper's contract.
- Before removing thin wrapper, check what policy, binding, or shared decision it preserves. Weigh navigation saved against logic duplicated at call sites.

## Observable Contracts

- Preserve behavior callers rely on, including ordering, failures, state, side effects, serialization, registration, configuration, material performance.
- When simplifying expression, check value caller consumes and work skipped on guarded paths.
- Separate intentional contract changes from behavior-preserving edits. If unable to establish refactor preserves behavior, narrow it or leave code intact.
- Report unrelated defects separately.

## Failure Handling and Reliability

- Distinguish failure, absence, unknown outcome, empty result. Report fallback as success only if caller's contract allows.
- Fix invariant violations at source. Preserve failure cause and information callers need to recover.
- Assign cleanup to resource owner. If acquisition fails partway, verify owner releases earlier acquisitions. Check cancellation and early returns too.
- Timeout can leave outcome unknown. Before retrying side effect, confirm replay safe or original effect did not occur.

Read [Reliability](references/quality/reliability.md) for error translation, partial success, replay, retry budgets, or work outliving caller.

## Trust Boundaries

- Validate shape and meaning of external inputs, including model and tool outputs, at trust boundaries. Add guards only for credible failures existing checks miss.
- Check caller's authority for requested action and resource independently of input validity. Keep untrusted data separate from executable instructions.
- Preserve diagnostic context without exposing sensitive values.

Read [Security](references/quality/security.md) when authority crosses boundaries, targets can change after validation, or data enters interpreter or sensitive output channel.

## Performance

- Look for work growing with input size or fan-out. Remove unnecessary calls, allocations, I/O, data movement before adding complexity.
- Ground optimization in observed bottleneck and caller's constraints. Compare equivalent completed work under representative loads.
- Before claiming gain, account for skipped work, cache effects, measurement noise.

Read [Performance Analysis](references/quality/performance.md) for scaling, contention, caching, batching, or benchmark design.

## Evidence and Acceptance

- Evaluate claims against reachable paths, actual contracts, material impact. Keep hypotheses and preferences separate from established requirements.
- If repeated fixes rely on same assumption and fail, test assumption.
- For version-sensitive behavior, check authoritative sources and runtime evidence.
- Verify affected contracts through actual call paths. Choose cheapest checks covering material failure paths without coupling tests to implementation details.
- Distinguish regressions from existing failures. Report verification gaps, including end-to-end behavior lower-level checks leave untested.
- Let existing tools enforce deterministic invariants.
- Stop when change meets requirements and addresses material regression risks.

## Languages

Read matching reference for each language whose code you substantially change or review.

- [Python](references/languages/python.md)
- [Rust](references/languages/rust.md)
- [TypeScript](references/languages/typescript.md)
- [Go](references/languages/go.md)
