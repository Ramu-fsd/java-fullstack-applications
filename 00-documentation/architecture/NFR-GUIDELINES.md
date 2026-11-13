# Non-Functional Requirements (NFR) Guidelines

**Author:** Rama Boya | [GitHub](https://github.com/ramu-fsd) | [LinkedIn](https://www.linkedin.com/in/ramuboya)

NFRs must be measurable and testable. Avoid statements such as "the system should be fast" or "highly available" without a target, scope and measurement method.

## NFR categories

| Category | Example measure |
|---|---|
| Performance | p95/p99 latency, throughput, response size |
| Scalability | Concurrent users, peak TPS, scale-out time |
| Availability | Availability target, maintenance window |
| Reliability | Error rate, successful transaction rate |
| Resilience | Recovery time, retry limits, failure isolation |
| Security | Authentication, authorization, encryption, audit coverage |
| Privacy | Data minimization, retention and masking |
| Capacity | CPU, memory, connection and queue limits |
| Operability | Health checks, logs, metrics, traces, alert coverage |
| Recoverability | RTO, RPO, backup restore validation |
| Maintainability | Deployment frequency, change failure rate, test coverage |
| Accessibility | Applicable WCAG target and validation approach |

## Write a testable NFR

For each NFR record:
- ID and category
- Requirement statement
- Workload and operating conditions
- Metric and target
- Measurement source
- Verification/test method
- Owner and priority

Example (illustrative, not a universal target):

> Under a defined workload of 500 requests/second with a representative read/write mix, 95% of successful account-summary requests should complete within 300 ms at the API boundary, excluding client network time.

## Capacity and performance planning

Document normal, peak and burst traffic; request mix; payload size; concurrency; data volume; growth assumptions; dependency limits; and test duration. Include connection-pool sizing, thread/executor limits, cache behavior and backpressure.

## Reliability and recovery

Define dependency timeouts, bounded retries with jitter, idempotency, circuit breakers, graceful degradation, health probes, backup frequency, restore testing, RTO and RPO. Distinguish liveness from readiness.

## Security NFRs

Specify identity provider, authentication strength, authorization model, TLS requirements, secret rotation, audit events, vulnerability management, data classification and retention. Never include actual secrets in NFR documents.
