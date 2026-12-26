# Performance

## Work per Result

- Vary input size and fan-out independently. For per-row queries, record counts and elapsed time to isolate startup cost from repeated work.
- Index reuse benchmarks can't justify rebuilding per lookup. Compare indexes and scans including construction, updates, and retained memory.
- Separate execution and wait times. If latency rises despite apparent CPU idleness, correlate queue time with the critical-path pool, lock, device, or single worker. Check whether shorter waits improve caller metrics.

## Load and Measurement

- Waiting for each response before sending the next request suppresses offered load during stalls. Match the arrival model. For independent arrivals, compare scheduled, started, completed, and timed-out requests. When callers wait, bound concurrency.
- Compare equivalent completed work. Consume lazy results. For end-to-end claims, include downstream work moved outside measurement.
- Separate cold starts from steady state. Repeat where variation occurs, e.g. independent process runs. For differences within run-to-run variation, report uncertainty.
- Dropping slow requests can improve success-only latency percentiles. Compare tail latency with throughput and failures.

## Caches and Batches

- Check whether the key covers all inputs affecting results and how long stale data is acceptable. Compare origin traffic after cold start or hot key expiry with warm-cache traffic.
- For batches, measure item arrival-to-completion time under sparse and saturated load. Include queue delay, memory held while filling batches, and work repeated after partial failure.
