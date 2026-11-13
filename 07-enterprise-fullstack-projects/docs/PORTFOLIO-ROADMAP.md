# Portfolio roadmap

## Recommended implementation order
1. Run all three projects locally and understand the request flow.
2. Add service-level tests for domain invariants.
3. Add authentication/authorization and role-specific UI.
4. Replace H2 with PostgreSQL using environment-based configuration.
5. Add pagination, structured logging, correlation IDs, and metrics.
6. Containerize frontend and backend; add Docker Compose.
7. Add CI quality gates and deployment manifests.

## What to explain in interviews
- Why the domain rules live in backend services
- Transaction boundaries and consistency
- API contract design and validation
- Frontend state and error handling
- NFR trade-offs: security, latency, availability, scalability, observability
