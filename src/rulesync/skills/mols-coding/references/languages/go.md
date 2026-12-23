# Go

## Shared Storage and Capture

- Slice of larger buffer can overwrite caller's next element on append. Exercise spare and exhausted capacity. Full slice expression `s[:n:n]` prevents growth into remaining buffer but still shares existing elements. Copy when mutation must be independent.
- For captured loop variables, check effective language version. In Go 1.22+, `for _, v := range xs` declares variables per iteration. `for _, v = range xs` reuses existing variable. Run callbacks after loop to expose accidental sharing.

## Errors and Cleanup

- Returning nil concrete pointer as `error` can yield non-nil interface. Check result at caller's interface boundary and return explicit nil on success.
- Wrapping with `%w` exposes underlying error to `errors.Is` and `errors.As`. Preserve cause callers should act on. Translate implementation-specific errors when exposure would make dependency part of API.
- Deferred call evaluates arguments at registration. To observe final error, read it inside deferred closure and check which variable return path updates.
- Defer in loop runs when surrounding function returns. If each iteration must release resource before next, give iteration own function scope or close resource explicitly.

## Goroutine Exit

- Trace path where consumer returns after one result. Producer blocked on next send cannot observe cancellation check outside send. Give blocking operations way to finish and verify producer exits.
- Cancellation signal requests shutdown. Before releasing shared resources, wait for workers still using them. Close shared output channel only after last sender finishes.
- Goroutine exit alone doesn't publish writes to readers. Find synchronization ordering each conflicting read and write. Clean race-detector run covers only interleavings exercised.
