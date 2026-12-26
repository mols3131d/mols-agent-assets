# Python

## Truth Values

- `and` and `or` return operands. Boolean substitution can preserve branches yet change stored or returned values. If only `None` means missing, `or` also replaces valid zero or empty values.

## Exceptions and Runtime Types

- Limit `try` to the operation the handler covers. Never mistake `KeyError` during conversion of a retrieved value for a missing key.
- Before replacing casts or suppressions, identify what establishes the runtime invariant. Keep parser-validated values narrowed without revalidating.
- Moving imports under `TYPE_CHECKING` may hide names from `get_type_hints()`. First check whether the framework resolves annotations at runtime. If consumers need `Annotated` metadata, verify introspection preserves extras.
- Warm `sys.modules` caches or working-directory overrides can mask packaging defects. Reproduce import failures via the actual entry point in a fresh process. Check which module loaded and whether registration depends on import order.

## Async Ownership

- Create the loop at its owning entry point. In a running loop, expose an awaitable path instead of nesting `asyncio.run()`. Blocking work in async functions still blocks the loop.
- Choose task composition by failure semantics. With default `gather`, the first propagated exception can leave siblings running. On ordinary child failure, `TaskGroup` cancels siblings and waits for cleanup.
- Assign an owner to retain background tasks through completion and observe failures. For work meant to survive caller timeout, verify result and resource ownership.
- Clean up in `finally` or an async context manager. Swallowing `CancelledError` can defeat timeouts and structured cancellation. Unless the owning scope deliberately handles it, propagate cancellation.

## Shared State

- Individual container operations and GIL assumptions don't guarantee an atomic check and update. Find what prevents other threads from acting on the same observation. Check the supported interpreter and build.
