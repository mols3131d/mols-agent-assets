# Go

## Shared Storage and Capture

- Appending to a slice can overwrite the caller's next buffer element. Test spare and exhausted capacity. The full slice expression `s[:n:n]` blocks growth into spare capacity but shares existing elements. Copy for independent mutation.
- For captured loop variables, check the effective language version. In Go 1.22+, `for _, v := range xs` declares variables per iteration. `for _, v = range xs` reuses the existing variable. Run callbacks after the loop to expose accidental sharing.

## Errors and Cleanup

- A nil concrete pointer as `error` can yield a non-nil interface. Check the caller's interface value. On success, return nil explicitly.
- Wrapping with `%w` exposes causes to `errors.Is` and `errors.As`. Preserve actionable causes. If exposure makes a dependency part of the API, translate implementation-specific errors.
- Deferred calls evaluate arguments at registration. To observe the final error, read it in a deferred closure. Check which variable each return updates.
- Loop defers run at function return. For release before the next iteration, use per-iteration function scopes or close resources explicitly.

## Goroutine Exit

- If a consumer returns after one result, a producer blocked on the next send cannot check cancellation outside that send. Trace this path. Give blocking operations a way to finish. Verify the producer exits.
- Cancellation requests shutdown. Before releasing shared resources, wait for workers using them. Close shared output channels only after all senders finish.
- Goroutine exit alone doesn't publish writes to readers. Clean race-detector runs cover only tested interleavings. Find the synchronization that orders each conflicting read and write.
