# TypeScript

## Runtime Shape

- Treat external values as unknown until boundary establishes downstream fields and constraints. Neither `as T` nor non-null assertion checks values at runtime. Reuse existing decoder if it establishes contract.
- Assigning wider object to narrower type keeps extra properties. If API restricts output fields, project them explicitly and inspect serialized value. Excess-property checks on fresh literals don't enforce return boundaries.
- When merging patches, compare omission, own property set to `undefined`, and explicit clearing values. Object spread can overwrite default with `undefined` even though JSON serialization omits property. Check project's `exactOptionalPropertyTypes` setting.
- When changing default from `||` to `??`, compare stored or returned value for `false`, `0`, and `""`. These bypass fallback under `??`. Boolean conversion can discard operand caller expects.
- Dynamic lookup can miss even with declared type `Record<string, T>`. Check actual key set and `noUncheckedIndexedAccess` before assuming result present.

## Callbacks and Completion

- When narrowing callback parameter, try value caller allows but implementation excludes. Under `strictFunctionTypes`, method parameters can pass checks that reject equivalent function-valued property.
- Callback typed to return `void` may accept async function. Inspect who awaits promise and observes rejection. `forEach` ignores callback results. Await sequentially for ordered effects or explicitly join concurrent work.
- Rejected `Promise.all` doesn't cancel started work. If one operation must succeed before another starts, invoke dependent operation after success.

## Emission and Loading

- Type stripping can run code without type checking. Verify project's type check separately from execution. Keep runtime registration imports when converting other imports to `import type`.
- TypeScript `paths` doesn't rewrite emitted imports. For package entry points, resolve built artifact with consumer's loader. Bundler may accept aliases or extensionless imports native Node ESM rejects.
