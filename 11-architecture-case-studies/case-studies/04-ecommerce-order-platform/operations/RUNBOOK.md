# Operations Runbook – E-commerce Order Platform

## Golden signals
- Request rate, error rate, p50/p95/p99 latency and saturation.
- Dependency latency/error rate and timeout counts.
- Database connection pool usage, slow queries and lock contention.
- Kafka consumer lag, retry volume, DLT depth and oldest-message age where applicable.
- Business metrics: failed journeys, stuck workflows and reconciliation exceptions.

## First response
1. Confirm customer impact and identify affected journey/tenant/region.
2. Check recent deployments, feature flags and dependency health.
3. Follow trace/correlation IDs across gateway, service, database and broker.
4. Apply safe mitigation: traffic shaping, rollback, circuit breaking or disabling optional functionality.
5. Preserve evidence and avoid manual data repair without an approved procedure.

## Recovery and follow-up
- Reconcile business state after ambiguous outcomes.
- Replay quarantined events only after fixing the cause and confirming idempotency.
- Record timeline, root cause, customer impact and preventive actions.
- Verify recovery against SLOs and business invariants.

## Operational risks
- Inventory reservation expiry and payment completion can race; define state transitions and reconciliation.\n- Compensation may fail and require a durable manual-review queue.\n- Do not trust client-submitted prices or inventory quantities.
