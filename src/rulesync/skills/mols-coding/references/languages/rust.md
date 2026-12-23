# Rust

## Ownership and Safety

- When a borrow outlives its owner, determine what actually escapes. For an independent task, move the needed owned data. For work bounded by a caller, consider keeping the future in that scope. A clone can silently replace shared identity with a snapshot.
- Before adding shared ownership or interior mutability, identify which operations must observe the same updates. Use a private field, newtype, or enum when it can make invalid construction or transitions impossible.
- At an `unsafe` boundary, identify what establishes validity, alignment, aliasing, and lifetime for each operation, including callbacks and foreign code. Check that safe callers cannot invalidate those assumptions.

## Suspension and Cancellation

- Trace a guard's actual drop point across `.await`. If the awaited path needs the same lock, an async mutex alone cannot resolve the cycle. For short state updates, finish the critical section before suspending.
- In a repeated Tokio `select!`, check what happens when a losing future is dropped and recreated. A partially completed `read_exact` or `write_all` can lose progress. Preserve the in-flight operation or track progress outside it when the next iteration must resume.
- Dropping a Tokio `JoinHandle` detaches the task. If completion matters, retain the handle and distinguish a join failure from an error returned by the task. Check whether blocking work can occupy a runtime worker.

## Results and Numbers

- Trace which failure a caller can recover from before converting a `Result` to an `Option` or panicking. A fallback that discards the only diagnostic changes the recovery contract.
- Test the first out-of-range value. Integer overflow checks can vary by build profile. Select checked, saturating, or wrapping arithmetic by the required result. Use a checked conversion when truncation or sign changes would violate the contract.

## Crate Boundaries

- Verify public paths and supported feature combinations from a consumer. Cargo can unify features requested by other dependencies, so a workspace build may mask an undeclared feature requirement.
- Keep visibility and lint exceptions narrow. When the supported compiler permits it, `#[expect]` can surface a suppression that no longer matches a diagnostic.
