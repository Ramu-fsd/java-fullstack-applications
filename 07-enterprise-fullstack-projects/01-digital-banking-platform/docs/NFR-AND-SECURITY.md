# NFR and security considerations

- **Consistency:** debit, credit, and transfer record commit atomically.
- **Correctness:** use `BigDecimal`; reject non-positive amounts and insufficient balances.
- **Availability:** add bounded retries only around safe downstream operations; never blindly retry a non-idempotent transfer.
- **Security:** add OAuth2/OIDC, role-based authorization, CSRF strategy for browser sessions, TLS, secrets management, rate limiting, and audit controls.
- **Scalability:** partition read-heavy account views from transaction processing; introduce a ledger and outbox/event publication pattern.
- **Observability:** correlate request, transfer, and audit identifiers; export latency, error rate, and transaction metrics.
