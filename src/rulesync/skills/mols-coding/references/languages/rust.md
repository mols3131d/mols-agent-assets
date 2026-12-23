# Rust

## Ownership and Safety

- When borrow outlives owner, determine what escapes. For independent task, move needed owned data. For caller-bounded work, consider keeping future in caller scope. Clone can silently replace shared identity with snapshot.
- Before adding shared ownership or interior mutability, identify operations that must see same updates. Use private field, newtype, or enum when it can prevent invalid construction or transitions.
- At `unsafe` boundary, identify what guarantees validity, alignment, aliasing, and lifetime per operation, including callbacks and foreign code. Check safe callers cannot break assumptions.

## Suspension and Cancellation

- Trace guard's actual drop point across `.await`. If awaited path needs same lock, async mutex alone cannot break cycle. For short state updates, finish critical section before suspending.
- In repeated Tokio `select!`, check effects of dropping and recreating losing future. Partial `read_exact` or `write_all` can lose progress. Preserve in-flight operation or track progress externally when next iteration must resume.
- Dropping Tokio `JoinHandle` detaches task. If completion matters, retain handle and distinguish join failure from task-returned error. Check whether blocking work can occupy runtime worker.

## Results and Numbers

- Trace failures caller can recover from before converting `Result` to `Option` or panicking. Fallback discarding sole diagnostic changes recovery contract.
- Test first out-of-range value. Integer overflow checks can vary by build profile. Select checked, saturating, or wrapping arithmetic by required result. Use checked conversion when truncation or sign changes would violate contract.

## Crate Boundaries

- Verify public paths and supported feature combinations from consumer. Cargo can unify features requested by other dependencies, so workspace build may mask undeclared feature requirement.
- Keep visibility and lint exceptions narrow. When supported compiler permits, `#[expect]` can flag suppression no longer matching a diagnostic.
