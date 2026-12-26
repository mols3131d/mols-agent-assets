# Reliability

## Recovery Boundaries

- Handle failures where callers can choose another outcome. If expected absence and access failure are both possible, require confirmed absence for fallback. Test both paths through real callers.
- When translating errors, preserve distinctions callers need to retry, reject, or escalate. Keep causes for diagnosis without exposing implementation details in public contracts.
- If the operation and cleanup both fail, check which error callers receive. If recovery differs, preserve both causes.

## Lost Responses and Replay

- Lost commit acknowledgements can leave outcomes unknown even after successful cleanup. Reconcile by original operation ID or replay under the original idempotency guarantee.
- Identical payloads can represent independent operations. For duplicate suppression, compare concurrent submissions, delayed replay, and key reuse for different intent. Check key scope and retention against actual retry windows.
- A separate “seen” flag can allow duplicate effects or suppress unexecuted operations. Check interruptions between recording the key and applying the change.
- For partial batches, separate committed, rejected, and unacknowledged items. For independent items, retry transient rejections individually. Before replaying non-idempotent effects, reconcile ambiguous outcomes.

## Time and Retry Budgets

- For nested retries, multiply maximum attempts per layer (caller, SDK, downstream services), including initial calls. Skip retries that cannot finish before the deadline.
- Check timeout coverage of waits, including queueing, connection setup, and backoff. At each hop, propagate the remaining budget without resetting it.
- Retry only if another attempt can change the outcome. If clients fail together, bound and spread retries to avoid synchronized bursts.

## Work After Abandonment

- Interrupt the second acquisition. Cancel during use. Verify release of acquired resources. If work outlives callers, trace ownership of results, failures, and cleanup.
- Under sustained overload, find where work accumulates. Check what producers observe at capacity and whether expired items compete with useful work.
