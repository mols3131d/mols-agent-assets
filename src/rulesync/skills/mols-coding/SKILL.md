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

For design-only requests, explain responsibilities, contracts, trade-offs, and verification. Leave code untouched.

## Observable Contracts

- Trace a representative call. Separate the requested change from behavior callers rely on: results, ordering, failures, side effects, registration, serialized data, and performance.
- Before simplifying a branch, compare the values callers consume and the work each guard skips. Narrow or skip refactors you cannot verify.

## Design

Start with [Design Principles](references/design/principles.md) for design or when changing or assessing responsibility boundaries, state ownership, compatibility, data flow, or overlapping work.

- Compare alternatives on the same change: which callers and tests must change, how many calls readers must trace, and what operators must manage. Prefer existing mechanisms when costs are comparable.
- Before adding synchronization, check whether one owner can perform all writes or writers can own disjoint state.

## Code Readability

- Limit edits to the affected behavior. If a call forces readers to decode flags or reconstruct conditions across files, name the decision in domain terms or keep its inputs together.
- Before inlining a wrapper, check which policies, bindings, or decisions callers would lose or duplicate.

## Failure Handling and Reliability

- Distinguish absence, empty results, failure, and unknown outcomes. Preserve causes and recovery options. Return fallback success only when the caller permits it.
- On partial acquisition, cancellation, or early return, verify that owners release acquired resources.
- A timeout does not prove failure. Retry side effects only after confirming safe replay or no prior effect.

Read [Reliability](references/quality/reliability.md) when translating errors, retrying, handling partial batches, or starting work that can outlive its caller.

## Trust Boundaries

- Reuse boundary checks for external data, including model and tool outputs. Validate both shape and meaning. Keep data separate from instructions.
- Check authority for the action and resource independently of input validity. Keep sensitive values out of diagnostics.

If authority crosses boundaries, targets can change after validation, or data enters an interpreter or sensitive output channel, read [Security](references/quality/security.md).

## Performance

- Count calls, allocations, and I/O per item. Compare equivalent completed work under representative loads before claiming gains.

Read [Performance Analysis](references/quality/performance.md) for fan-out, contention, caching, batching, scaling, or benchmarks.

## Evidence and Acceptance

- Confirm the failure independently of the proposed fix. If failed attempts share an assumption, test it directly.
- Check the changed behavior and material failure paths through actual callers. Distinguish regressions, existing failures, and unverified paths.

## Languages

For code you substantially change or review, read each relevant language reference.

- [Python](references/languages/python.md)
- [Rust](references/languages/rust.md)
- [TypeScript](references/languages/typescript.md)
- [Go](references/languages/go.md)
