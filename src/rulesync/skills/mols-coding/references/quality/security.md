# Security

## Authority and Resource Selection

- Trace acting identities, operations, and resolved resources to access points. Check whether changing only the resource identifier can cross ownership or tenant boundaries. If credentials differ, include indirect paths like queued work and shared caches.
- If permissions or ownership can change between validation and use, identify which decision must hold at execution. Bind it to the operation or recheck it against the actual resource.
- Well-formed requests can exceed caller authority. For model or tool proposals, derive permitted operations and targets from that authority. Validate arguments separately.

## Interpretation and Disclosure

- Compare validated representations with those consumers interpret. If paths resolve or URLs redirect after validation, enforce the boundary on the final target or block the transition.
- When data enters a query, command, or template, use the destination's parameter or argument API. If input selects syntax or operations that cannot be bound as data, map supported choices to fixed implementations.
- Follow restricted fields through serialization, errors, logs, and traces. Inspect failure paths where libraries may include raw requests or credentials. Keep diagnostic identifiers. Exclude secrets.
