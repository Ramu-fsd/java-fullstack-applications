# Non-Functional Requirements

| Attribute | Illustrative target | Design response |\n|---|---|---|\n| Availability | 99.95% for core APIs | Multi-AZ, health checks, graceful dependency degradation |\n| Latency | p95 under 300 ms for balance reads | Read model, indexed queries, bounded downstream calls |\n| Correctness | No duplicate financial posting | Idempotency, unique constraints, ledger invariants |\n| Recovery | RPO/RTO set by business tier | Tested backups, replication and recovery exercises |
