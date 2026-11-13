# Architecture

```mermaid
flowchart LR
  U[Browser] --> FE[React + TypeScript]
  FE -->|HTTPS REST / JSON| API[Spring Boot API]
  API --> S[Banking Service]
  S --> R[(Spring Data JPA)]
  R --> DB[(H2 demo database)]
  S --> T[Transfer record]
```

## Important design decisions
- The controller handles HTTP concerns; the service owns transfer rules.
- `@Transactional` keeps debit, credit, and transfer persistence in one database transaction.
- Monetary values use `BigDecimal`, not floating-point arithmetic.
- This demo does not implement idempotency, authentication, fraud controls, ledger accounting, or external payment rails. Those are explicit production-hardening exercises.
