# High-Level Design – Task Management Application

React + TypeScript browser UI calls a Spring MVC REST API. Controllers validate and map HTTP requests, application services enforce business rules, Spring Data JPA repositories persist data in H2 locally.

## Request flow
1. User interacts with a React component.
2. Component calls `src/api/client.ts`.
3. Browser sends JSON to `/api/v1`.
4. Spring controller validates the request and delegates to service.
5. Service applies business rules and uses repository.
6. Response DTO is serialized to JSON and rendered by React.

## Production evolution
Add TLS, OIDC/OAuth2, JWT validation, PostgreSQL + Flyway, OpenAPI, Testcontainers, CI/CD and observability. Banking workflows require additional ledger, idempotency, audit and regulatory controls.
