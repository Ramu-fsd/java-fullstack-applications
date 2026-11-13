# Full-Stack Roadmap

1. Employee Management: React forms, typed API clients, Spring MVC, service layer, JPA CRUD and validation.
2. Task Management: filtering, task lifecycle, status transitions, error handling and UI state.
3. Banking Customer Portal: dashboard composition, account summaries, transaction history and monetary data representation.

## Architecture principles
- React components own presentation and interaction state.
- API client modules own HTTP communication.
- Controllers handle HTTP mapping; services own business rules.
- DTOs define the API contract; do not expose persistence entities.
- Repositories own persistence.
- Restrict local CORS to the Vite development origin.

## Production extensions
PostgreSQL + Flyway, OAuth2/OIDC + JWT, OpenAPI, Testcontainers, browser E2E tests, Docker, CI/CD, structured logging, metrics and distributed tracing.
