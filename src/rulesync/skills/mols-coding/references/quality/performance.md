# Performance

## Work per Result

- Vary input size and fan-out independently. If a single call issues a query per row, record query counts as well as elapsed time to separate repeated work from startup cost.
- Include construction, updates, and retained memory when comparing an index with a scan. A benchmark that reuses an index cannot justify rebuilding it for every lookup.
- Separate execution time from waiting. If latency rises while CPU appears idle, correlate queue time with the pool, lock, device, or single worker on the critical path. Check whether reducing that wait improves the caller's metric.

## Load and Measurement

- Match the arrival model. Waiting for each response before sending the next request suppresses offered load during stalls. For independent arrivals, compare scheduled, started, completed, and timed-out requests. Use bounded concurrency when callers actually wait.
- Compare the same completed work. Consume lazy results and include downstream work moved out of the measured region when claiming an end-to-end gain.
- Separate cold starts from steady state. Repeat at the level where variation occurs, such as independent process runs. If the difference falls within run-to-run variation, report the uncertainty.
- Compare tail latency alongside throughput and failures. Dropping slow requests can improve percentiles computed only over successful responses.

## Caches and Batches

- Check whether the key captures each input that changes the result and how long stale data is acceptable. Compare origin traffic after a cold start or a hot key expires with warm-cache traffic.
- For batching, measure time from item arrival to completion under sparse and saturated load. Include queue delay, memory held while filling the batch, and work repeated after partial failure.
