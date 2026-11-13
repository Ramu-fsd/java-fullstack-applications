# High-Level Design – Task Management Application

Angular standalone components render the UI and use Signals for view state. An injectable Angular service calls the Spring MVC API through HttpClient. Controllers validate and map requests, services apply business rules, repositories persist state in H2 locally.

## Request flow
1. User interacts with an Angular component.
2. Component invokes the typed API service.
3. HttpClient sends JSON to `/api/v1`.
4. Spring controller validates and delegates to the application service.
5. Service calls the JPA repository.
6. Response DTO is serialized and the Angular signal state is updated.

## Production evolution
Add TLS, OIDC/OAuth2, server-side authorization, PostgreSQL + Flyway, OpenAPI, Testcontainers, E2E tests and observability.
