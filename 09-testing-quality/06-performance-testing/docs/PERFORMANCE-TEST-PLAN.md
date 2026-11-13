# Performance test plan

## Test types
- Smoke: verify scripts and environment with minimal traffic.
- Load: expected normal and peak traffic over a defined steady-state window.
- Stress: increase traffic until the system violates its SLO or resource limits.
- Spike: sudden traffic increase and recovery.
- Soak: sustained traffic to detect leaks, queue growth, and degradation.

## Define workload
Record request mix, arrival rate, concurrency, payload sizes, authentication, data cardinality, think time, and test duration. Model production traffic rather than maximizing virtual users arbitrarily.

## Measure
- Throughput (requests/transactions per second)
- p50, p90, p95, p99 latency
- Error rate and timeout rate
- CPU, heap, GC pauses, thread/connection pools
- Database query latency, lock waits, connection saturation
- Kafka lag and consumer throughput when applicable
- Autoscaling events and recovery time

## Guardrails
Run only against systems you own or are authorized to test. Coordinate with service owners, define a stop condition, and avoid production tests without an approved plan.
