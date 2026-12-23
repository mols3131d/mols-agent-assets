# Python

## Truth Values

- `and` and `or` return operands. Boolean substitution can preserve branching but change returned or stored value. If only `None` means missing, `or` fallback also replaces valid zero or empty values.

## Exceptions and Runtime Types

- Limit `try` block to operation whose failure handler recognizes. Never mistake `KeyError` during retrieved value conversion for missing lookup key.
- Replace cast or suppression only after identifying what establishes runtime invariant. If parser already validates value, carry narrowed type forward without revalidating.
- Before moving imports under `TYPE_CHECKING`, check whether framework resolves annotations at runtime. Names may become unavailable to `get_type_hints()`. If consumers rely on `Annotated` metadata, check whether introspection preserves extras.
- Reproduce import failures through actual entry point in fresh process. Check which module loaded and whether registration depends on import order. Warm `sys.modules` cache or working-directory override can hide packaging defect.

## Async Ownership

- Keep loop creation at entry point owning loop. In running loop, expose awaitable path instead of nesting `asyncio.run()`. Moving blocking work into async function still blocks loop.
- Choose task composition by failure semantics. With default `gather`, first propagated exception can leave siblings running. `TaskGroup` cancels remaining siblings on ordinary child failure and waits for cleanup.
- Give background tasks owner that retains them until completion and observes failures. If work should survive caller timeout, verify who owns eventual result and resources.
- Clean up in `finally` or async context manager. Swallowing `CancelledError` can defeat timeouts and structured cancellation. Propagate unless owning scope deliberately handles cancellation.

## Shared State

- For check then update, identify what prevents another thread acting on same observation. Individual container operations and GIL assumptions don't guarantee atomic sequence. Check supported interpreter and build.
