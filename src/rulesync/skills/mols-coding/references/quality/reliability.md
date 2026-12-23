# Reliability

## Recovery Boundaries

- Handle failure where caller can choose another outcome. If absence expected but access can fail, limit fallback to confirmed absence. Exercise both paths through real caller.
- When translating errors, preserve distinctions caller uses to retry, reject, or escalate. Keep underlying cause available for diagnosis without exposing implementation details in public contract.
- If operation and cleanup both fail, check which error reaches caller. Preserve both causes if recovery actions differ.

## Lost Responses and Replay

- If commit acknowledgement lost, outcome may remain unknown even after successful cleanup. Reconcile using original operation ID or replay under original idempotency guarantee.
- If duplicate suppression matters, compare concurrent submissions, delayed replay, and same-key reuse for different intent. Check key scope and retention against actual retry window. Identical payloads can represent independent operations.
- Inspect what happens if execution stops between recording key and applying change. Separate “seen” flag can allow duplicate effects or suppress operation that never ran.
- For partial batch, separate committed, rejected, and unacknowledged items. Retry transient rejections individually if items independent. Reconcile ambiguous outcomes before replaying non-idempotent effects.

## Time and Retry Budgets

- For nested retries, multiply maximum attempts per layer, including each initial call. Account for caller, SDK, and downstream services. Skip retries that cannot finish before deadline.
- Check which waits timeout covers, including queueing, connection setup, and backoff. Propagate remaining budget instead of restarting full timeout at each hop.
- Retry only if another attempt can change outcome. If clients fail together, bound and spread retries to avoid synchronizing next burst.

## Work After Abandonment

- Interrupt second acquisition and cancel during use. Verify release of resources already acquired. If work continues after caller leaves, trace who owns result, failure, and cleanup.
- Under sustained overload, identify where work accumulates. Check what producers observe at capacity and whether expired items still compete with useful work.
