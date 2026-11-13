# Non-Functional Requirements

| Attribute | Design target | Controls |\n|---|---|---|\n| Duplicate safety | One logical payment per key | Unique key, request hash, idempotent consumers |\n| Throughput | Sized from peak merchant TPS | Partitioning, bounded concurrency, back-pressure |\n| Resilience | Provider outage does not lose accepted intent | Durable queue/outbox, retries with jitter, circuit breaker |\n| Auditability | Trace each state transition | Correlation IDs, append-only audit events |
