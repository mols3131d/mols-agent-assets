# Security

## Authority and Resource Selection

- Trace the acting identity, operation, and resolved resource to the point of access. Check whether changing only the resource identifier can cross an ownership or tenant boundary. Include indirect paths such as queued work and shared caches when they use different credentials.
- When permissions or ownership can change between validation and use, establish which decision must still hold at execution. Bind it to the operation or recheck it against the resource actually used.
- For model or tool output that proposes an action, derive permitted operations and targets from the caller's authority. Validate the proposed arguments separately. A well-formed request can still exceed the caller's scope.

## Interpretation and Disclosure

- Compare the representation checked with the one the consumer interprets. If paths are resolved or URLs redirected after validation, enforce the boundary on the final target or prevent the transition.
- When data crosses into a query, command, or template, use the destination's parameter or argument API. If an input selects syntax or an operation that cannot be bound as data, map supported choices to fixed implementations.
- Trace restricted fields through serialization, errors, logs, and traces. Inspect failure paths where a library may include raw requests or credentials. Keep diagnostic identifiers while excluding secrets.
