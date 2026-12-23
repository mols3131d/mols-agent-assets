# Go

## Shared Storage and Capture

- A slice of a larger buffer can overwrite the caller's next element on append. Exercise both spare and exhausted capacity. A full slice expression such as `s[:n:n]` prevents growth into the remaining buffer but still shares existing elements. Copy when mutation must be independent.
- For captured loop variables, check the effective language version. In Go 1.22 and later, variables declared by `for _, v := range xs` are per iteration. Assignment with `for _, v = range xs` reuses the existing variable. Run the callbacks after the loop to expose accidental sharing.

## Errors and Cleanup

- Returning a nil concrete pointer as an `error` can yield a non-nil interface. Check the result at the caller's interface boundary and return an explicit nil on success.
- Wrapping with `%w` exposes an underlying error to `errors.Is` and `errors.As`. Preserve a cause callers should act on. Translate implementation-specific errors when exposing them would make the dependency part of the API.
- A deferred call evaluates its arguments when registered. To observe the final error, read it inside the deferred closure and check which variable the return path updates.
- A defer in a loop runs when the surrounding function returns. If each iteration must release a resource before the next, give that iteration its own function scope or close it explicitly.

## Goroutine Exit

- Trace the path where a consumer returns after one result. A producer blocked on its next send cannot observe a cancellation check outside that send. Give blocking operations a way to finish and verify the producer exits.
- A cancellation signal requests shutdown. If a caller releases shared resources, wait for the workers that still use them. Close a shared output channel only after the last sender has finished.
- Goroutine exit alone does not publish writes to readers. Find the synchronization that orders each conflicting read and write. A clean race-detector run covers only the interleavings exercised.
