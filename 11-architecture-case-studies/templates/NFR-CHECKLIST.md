# NFR Checklist

- [ ] Workload profile: average/peak TPS, burst duration, concurrency and payload sizes
- [ ] Latency targets: p50, p95, p99 and timeout budget across dependencies
- [ ] Availability target and customer-journey SLI
- [ ] Horizontal scaling limits, queue depth and back-pressure
- [ ] Consistency requirements and acceptable staleness
- [ ] Idempotency, deduplication and replay strategy
- [ ] RTO/RPO, backup retention and restore-test cadence
- [ ] Multi-AZ/region failure strategy and dependency failure modes
- [ ] Authentication, authorization, least privilege and service identity
- [ ] Encryption in transit/at rest, key/certificate rotation
- [ ] PII classification, masking, retention and deletion
- [ ] Audit trail, tamper resistance and access review
- [ ] Logs, metrics, traces, dashboards and actionable alerts
- [ ] Capacity, load, soak, spike and failover tests
- [ ] Deployment strategy, backward compatibility and rollback
- [ ] Cost model, quotas and resource ownership
