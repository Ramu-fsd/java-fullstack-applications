# Enterprise engineering checklist

| Area | Current baseline | Production extension |
|---|---|---|
| API design | REST, DTO/record request models | OpenAPI, versioning, consumer contracts |
| Validation | Jakarta Bean Validation and domain checks | Shared error schema and validation telemetry |
| Persistence | Spring Data JPA + H2 | PostgreSQL, migrations, indexes, backups |
| Security | CORS for local development only | OIDC, RBAC/ABAC, CSRF, TLS, secrets |
| Reliability | Transaction boundaries in business operations | Idempotency, outbox, retries, bulkheads |
| Observability | Actuator health/metrics | Logs, traces, dashboards, SLOs, alerts |
| Testing | Spring context smoke tests | Unit, integration, contract, E2E, load tests |
| Delivery | Local run scripts | CI/CD, container scanning, signed artifacts |
