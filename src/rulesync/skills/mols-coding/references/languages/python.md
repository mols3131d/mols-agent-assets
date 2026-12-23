# Python

## Truth Values

- `and` and `or` return operands. Replacing an expression with a Boolean can preserve branching but change a returned or stored value. If only `None` means missing, an `or` fallback also replaces valid zero or empty values.

## Exceptions and Runtime Types

- Limit a `try` block to the operation whose failure the handler recognizes. A `KeyError` raised while converting a retrieved value must not be mistaken for a missing lookup key.
- Replace a cast or suppression only after identifying what establishes the runtime invariant. If a parser already validates the value, carry its narrowed type forward instead of validating twice.
- Before moving imports under `TYPE_CHECKING`, check whether a framework resolves annotations at runtime. Names can become unavailable to `get_type_hints()`. If consumers rely on `Annotated` metadata, check whether introspection preserves extras.
- Reproduce import failures through the actual entry point in a fresh process. Check which module was loaded and whether registration depends on import order. A warm `sys.modules` cache or a working-directory override can hide a packaging defect.

## Async Ownership

- Keep loop creation at an entry point that owns the loop. In a running loop, expose an awaitable path instead of nesting `asyncio.run()`. Moving blocking work into an async function still blocks the loop.
- Choose task composition by failure semantics. With default `gather`, the first propagated exception can leave siblings running. A `TaskGroup` cancels remaining siblings on an ordinary child failure and waits for cleanup.
- Give background tasks an owner that retains them until completion and observes failures. If work should survive a caller timeout, verify who owns the eventual result and resources.
- Clean up in `finally` or an async context manager. Catching and swallowing `CancelledError` can defeat timeouts and structured cancellation. Propagate it unless the owning scope deliberately handles cancellation.

## Shared State

- For a check followed by an update, identify what prevents another thread from acting on the same observation. Individual container operations and assumptions about the GIL do not establish atomicity of the sequence. Check the supported interpreter and build.
