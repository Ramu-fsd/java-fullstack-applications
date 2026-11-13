# NFR and security

- **Privacy:** mask sensitive attributes by role; do not expose more PII than a use case requires.
- **Access control:** enforce customer-level authorization on the server, not only in the UI.
- **Performance:** add database indexes and pagination; use a bounded cache for stable reference data.
- **Resilience:** apply timeouts and bulkheads if the profile is later composed from downstream services.
- **Data quality:** define source-of-truth ownership, merge rules, freshness indicators, and conflict resolution.
- **Audit:** record who viewed or changed sensitive customer data where regulation/policy requires it.
