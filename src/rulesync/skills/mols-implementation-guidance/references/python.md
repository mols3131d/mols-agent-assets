# Python Guidance

- Scope `try` to the intended failure source because unrelated calls can raise the same exception.
- Do not rely on type annotations alone for runtime validation.
- Fix static typing without needless runtime changes or masking uncertainty with casts, `Any`, or suppressions.
- Preserve runtime-consumed annotations.
- Before using `sys.path`, `PYTHONPATH`, or `cwd` workarounds, diagnose import failures through package layout, entrypoint, and invocation.
- In `asyncio`, account for blocking work, task lifetime, and failure propagation.
- Propagate cancellation unless the owning scope's contract intentionally handles it.
- Do not bypass loop ownership with `asyncio.run()` or a new loop.
- Judge thread safety and parallelism by documented interpreter and build guarantees, not assumptions about the GIL or built-in atomicity.
