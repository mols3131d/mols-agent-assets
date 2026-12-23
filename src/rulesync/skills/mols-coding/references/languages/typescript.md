# TypeScript

## Runtime Shape

- Treat external values as unknown until the boundary establishes the fields and constraints used downstream. Neither `as T` nor a non-null assertion checks a value at runtime. Reuse an existing decoder if it already establishes the contract.
- Assigning a wider object to a narrower type does not strip extra properties. If an API restricts output fields, project them explicitly and inspect the serialized value. Excess-property checks on fresh literals do not enforce this at a return boundary.
- When merging patches, compare omission, an own property set to `undefined`, and any explicit clearing value. Object spread can overwrite a default with `undefined` even though JSON serialization omits that property. Check the project's `exactOptionalPropertyTypes` setting.
- When changing a default from `||` to `??`, compare the stored or returned value for `false`, `0`, and `""`. These bypass the fallback under `??`. Converting the expression to a Boolean can also discard the operand a caller expects.
- A dynamic lookup can miss even when its declared type is `Record<string, T>`. Check the actual key set and `noUncheckedIndexedAccess` before treating a result as present.

## Callbacks and Completion

- When narrowing a callback parameter, try a value allowed by the caller but excluded by the implementation. Under `strictFunctionTypes`, method parameters can pass checks that reject the equivalent function-valued property.
- A callback typed to return `void` may accept an async function. Inspect who awaits the promise and observes rejection. `forEach` ignores callback results. Await sequentially for ordered effects or explicitly join concurrent work.
- A rejected `Promise.all` does not cancel work already started. If one operation must succeed before another starts, invoke the dependent operation after that success.

## Emission and Loading

- Type stripping can run code without type checking it. Verify the project's type check separately from execution. Keep runtime registration imports when converting other imports to `import type`.
- TypeScript `paths` does not rewrite emitted imports. For package entry points, resolve the built artifact with the consumer's loader. A bundler may accept aliases or extensionless imports that native Node ESM rejects.
