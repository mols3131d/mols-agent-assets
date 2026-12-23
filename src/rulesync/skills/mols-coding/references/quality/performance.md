# Performance

## Work per Result

- Vary input size and fan-out independently. If one call queries per row, record query counts and elapsed time to separate repeated work from startup cost.
- Include construction, updates, and retained memory when comparing index vs scan. Index reuse benchmark can't justify rebuilding per lookup.
- Separate execution time from wait time. If latency rises while CPU looks idle, correlate queue time with critical-path pool, lock, device, or single worker. Check whether cutting wait improves caller's metric.

## Load and Measurement

- Match arrival model. Waiting for each response before next request suppresses offered load during stalls. For independent arrivals, compare scheduled, started, completed, and timed-out requests. Use bounded concurrency when callers actually wait.
- Compare same completed work. Consume lazy results and include downstream work moved outside measured region when claiming end-to-end gain.
- Separate cold starts from steady state. Repeat where variation occurs, e.g. independent process runs. If difference falls within run-to-run variation, report uncertainty.
- Compare tail latency alongside throughput and failures. Dropping slow requests can improve success-only latency percentiles.

## Caches and Batches

- Check whether key captures every input affecting result and how long stale data stays acceptable. Compare origin traffic after cold start or hot key expiry with warm-cache traffic.
- For batching, measure item arrival-to-completion time under sparse and saturated load. Include queue delay, memory held while batch fills, and work repeated after partial failure.
