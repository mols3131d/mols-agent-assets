# Reliability

## Recovery Boundaries

- Handle a failure where the caller can choose a different outcome. If absence is expected but access can also fail, confine the fallback to confirmed absence. Exercise both paths through the real caller.
- When translating an error, preserve the distinction the caller uses to retry, reject, or escalate. Keep the underlying cause available for diagnosis without exposing implementation details as part of the public contract.
- If both the operation and cleanup fail, check which error reaches the caller. Preserve both causes when they require different recovery actions.

## Lost Responses and Replay

- If the commit acknowledgement is lost, the outcome can remain unknown even after successful cleanup. Reconcile the result using the original operation ID or replay under the original idempotency guarantee.
- If duplicate suppression matters, compare concurrent submissions, a delayed replay, and reuse of the same key for different intent. Check the key's scope and retention against the actual retry window. Identical payloads can represent independent operations.
- Inspect what happens if execution stops between recording the key and applying the change. A separate “seen” flag can admit duplicate effects or suppress an operation that never ran.
- For a partial batch, separate committed, rejected, and unacknowledged items. Retry transient rejections individually when items are independent. Reconcile ambiguous outcomes before replaying non-idempotent effects.

## Time and Retry Budgets

- For nested retries, multiply the maximum attempts per layer, including each initial call. Account for the caller, SDK, and downstream services. Skip retries that cannot finish before the deadline.
- Check which waits the timeout covers, including queueing, connection setup, and backoff. Propagate the remaining budget instead of restarting the full timeout at each hop.
- Retry only when another attempt can change the outcome. If clients fail together, bound and spread retries to avoid synchronizing the next burst.

## Work After Abandonment

- Interrupt a second acquisition and cancel during use. Verify release of resources already acquired. If work continues after the caller leaves, trace who owns its result, failure, and cleanup.
- At sustained overload, identify where work accumulates. Check what producers observe at capacity and whether expired items still compete with useful work.
