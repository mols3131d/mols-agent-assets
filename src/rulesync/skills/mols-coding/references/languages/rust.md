# Rust

## Ownership and Safety

- If a borrow outlives its owner, find what escapes. Clone can silently replace shared identity with a snapshot. For independent tasks, move the owned data they need. For caller-bounded work, consider keeping the future in the caller's scope.
- Before adding shared ownership or interior mutability, identify operations needing the same updates. Where possible, use private fields, newtypes, or enums to prevent invalid construction or transitions.
- At `unsafe` boundaries, identify what guarantees validity, alignment, aliasing, and lifetime for each operation, including callbacks and foreign code. Verify safe callers cannot break those assumptions.

## Suspension and Cancellation

- Trace where the guard drops across `.await`. If the awaited path needs the same lock, an async mutex alone cannot break the cycle. For short state updates, leave the critical section before suspending.
- In repeated Tokio `select!`, check effects of dropping and recreating losing futures. Partial `read_exact` or `write_all` can lose progress. To resume next iteration, preserve in-flight work or track progress externally.
- Dropping a Tokio `JoinHandle` detaches the task. If completion matters, retain the handle and distinguish join failures from errors the task returns. Check whether blocking work can occupy runtime workers.

## Results and Numbers

- Before converting `Result` to `Option` or panicking, trace failures callers can recover from. A fallback that drops the sole diagnostic changes the recovery contract.
- Integer overflow checks can vary by build profile. Test the first out-of-range value. Match checked, saturating, or wrapping arithmetic to required results. If contracts forbid truncation or sign changes, use checked conversion.

## Crate Boundaries

- Cargo feature unification across dependencies can mask undeclared feature requirements in workspace builds. Verify public paths and supported feature combinations as a consumer.
- Keep visibility and lint exceptions narrow. Where the compiler supports it, `#[expect]` can flag suppressions without matching diagnostics.
