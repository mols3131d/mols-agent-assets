# TypeScript

## Runtime Shape

- Neither `as T` nor non-null assertions check runtime values. Treat external values as unknown until boundary checks establish downstream fields and constraints. Reuse existing decoders that enforce the contract.
- Assigning to a narrower type keeps extra properties. Excess-property checks on fresh literals don't enforce return boundaries. For restricted API outputs, explicitly project allowed fields. Inspect serialized values.
- When merging patches, compare omission, own properties set to `undefined`, and explicit clearing values. Object spread can overwrite defaults with `undefined` even though JSON serialization omits the property. Check the project's `exactOptionalPropertyTypes`.
- When replacing `||` with `??`, compare stored or returned values for `false`, `0`, and `""`. These bypass fallback under `??`. Boolean conversion can discard expected operands.
- Even `Record<string, T>` lookups can miss. Before assuming a hit, check actual keys and `noUncheckedIndexedAccess`.

## Callbacks and Completion

- Under `strictFunctionTypes`, method parameters can pass checks that reject equivalent function-valued properties. When narrowing callback parameters, try values callers allow but implementations exclude.
- A `void` callback type may accept async functions. Check who awaits promises and observes rejection. `forEach` ignores callback results. For ordered effects, await sequentially. Join concurrent work explicitly.
- `Promise.all` rejection doesn't cancel ongoing work. If one operation requires another to succeed, wait for success before starting the dependent operation.

## Emission and Loading

- Type stripping can skip type checking. Verify the project's type check separately. When switching to `import type`, keep runtime registration imports.
- TypeScript `paths` doesn't rewrite emitted imports. Bundlers may accept aliases or extensionless imports native Node ESM rejects. Resolve built package entry points with the consumer's loader.
