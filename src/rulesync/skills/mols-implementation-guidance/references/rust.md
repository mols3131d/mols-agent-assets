# Rust Guidance

- Resolve ownership and lifetime errors at their source. Do not introduce cloning, shared ownership, interior mutability, leaking allocations, or `'static` bounds merely to satisfy the borrow checker. Match ownership transfer and borrowing to the actual lifetime and access requirements.
- Model material invariants with appropriate newtypes, enums, private fields, and validated constructors. Prefer concrete types and direct control flow unless abstraction or indirection has a demonstrated benefit.
- Distinguish recoverable failures from violated internal invariants. Do not substitute `unwrap`, `expect`, panics, unchecked indexing, `.ok()`, discarded results, or silent defaults for contract-required handling. Legitimate assertions and fallbacks remain valid.
- Choose checked, saturating, wrapping, or ordinary arithmetic according to the numeric contract. Use lossless or checked conversions where appropriate; justify intentional lossy conversions and precision loss.
- Account for task ownership, cancellation safety, blocking operations, lock lifetimes across suspension points, and unobserved task failures. Do not introduce shared mutable state solely to resolve ownership errors.
- Do not use `unsafe` to bypass ownership, lifetime, or thread-safety constraints. For necessary unsafe operations, keep the boundary narrow and establish the safety invariants, including those imposed on callers and foreign code.
- Minimize visibility; expose intentional APIs through module or crate boundaries. Preserve supported Cargo features and public API contracts.
- Fix diagnostics at their source. Keep necessary lint exceptions narrow and justified; prefer `#[expect]` when supported and appropriate. Do not weaken verification to make a change pass.

## References

- [Microsoft Pragmatic Rust Guidelines](https://microsoft.github.io/rust-guidelines/)
- [Rust API Guidelines](https://rust-lang.github.io/api-guidelines/)
- [Apollo Rust Best Practices](https://github.com/apollographql/skills)
- [Rust Hardening](https://github.com/ytakano/rust_skills/tree/main/skills/rust-hardening)
