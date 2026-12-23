# Security

## Authority and Resource Selection

- Trace acting identity, operation, resolved resource to access point. Check whether changing only resource identifier can cross ownership or tenant boundary. Include indirect paths like queued work and shared caches when credentials differ.
- When permissions or ownership can change between validation and use, establish which decision must hold at execution. Bind it to operation or recheck against actual resource used.
- When model or tool output proposes action, derive permitted operations and targets from caller's authority. Validate proposed arguments separately. Well-formed requests can still exceed caller's scope.

## Interpretation and Disclosure

- Compare representation checked with representation consumer interprets. If paths resolve or URLs redirect after validation, enforce boundary on final target or prevent transition.
- When data enters query, command, or template, use destination's parameter or argument API. If input selects syntax or operation that can't be bound as data, map supported choices to fixed implementations.
- Trace restricted fields through serialization, errors, logs, and traces. Inspect failure paths where library may include raw requests or credentials. Keep diagnostic identifiers, exclude secrets.
