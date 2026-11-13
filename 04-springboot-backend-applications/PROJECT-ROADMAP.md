# Spring Boot Backend Applications – Roadmap

## Recommended sequence
1. REST API Basics – controller, DTO, HTTP methods, status codes, configuration and exception mapping.
2. Employee Management – entity lifecycle, repositories, service layer, validation and CRUD.
3. Product Catalog – pagination, sorting, filtering and API response design.
4. Banking Transactions – `@Transactional`, isolation, optimistic locking, idempotency design and money-safe calculations.
5. Secure Task Management – authentication, authorization, password encoding, method security and security testing.
6. Order Management – lifecycle transitions, orchestration, consistency, observability and integration boundaries.

## Production engineering extensions
- Replace H2 with PostgreSQL and use Flyway or Liquibase migrations.
- Add Testcontainers integration tests.
- Add OpenAPI documentation.
- Add structured logging, correlation IDs, Micrometer metrics and tracing.
- Add Dockerfile and CI pipeline.
- Add OAuth2 Resource Server / JWT integration for a realistic enterprise identity flow.
- Add resilience, rate limiting, caching and outbox/event publishing where justified.

## Definition of done
- `mvn clean test` passes.
- API endpoints and sample payloads are documented.
- Validation and error paths are demonstrated.
- Domain rules are in service/domain layers, not controllers.
- HLD, Mermaid and editable Draw.io diagrams are present.
