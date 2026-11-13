# Enterprise testing strategy

```mermaid
flowchart TB
  U[Developer change] --> L[Static analysis + unit tests]
  L --> I[Component / integration tests]
  I --> C[API contract verification]
  C --> E[Critical E2E journeys]
  E --> P[Performance and resilience tests]
  P --> D[Deployment quality gates]
```

## Test pyramid
- Many fast unit tests for domain logic.
- A focused set of component and integration tests for framework/database boundaries.
- Contract tests to protect service consumers and providers.
- A small, reliable E2E suite for critical user journeys.
- Performance, security, and resilience tests at release and capacity-planning milestones.
