# ADR-001: Start with a single-service customer read model

- Status: Accepted
- Context: Portfolio baseline should run locally without multiple dependent services.
- Decision: Keep customer search and profile reads in one Spring Boot service; document future domain composition.
- Consequences: Simple startup and clear extension path; cross-domain aggregation, consent, and access controls remain future work.
