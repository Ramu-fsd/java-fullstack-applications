# Angular + Spring Boot Full-Stack Roadmap

1. Employee Management: standalone components, signals, reactive forms, HttpClient and Spring Boot CRUD.
2. Task Management: signals/computed state, status transitions, filtering and backend validation.
3. Banking Customer Portal: dashboard composition, typed account/transaction models and API integration.

## Angular practices demonstrated
- Standalone bootstrap with `bootstrapApplication`.
- `provideHttpClient`.
- Injectable API services.
- Signals and computed state.
- Typed interfaces.
- Template control flow (`@if`, `@for`).
- Reactive forms with validation.

## Backend practices
- Thin REST controllers and DTOs.
- Service-layer business rules.
- Spring Data JPA repositories.
- Transaction boundaries where needed.
- Jakarta Bean Validation.
- Centralized exception handling.

## Production extensions
PostgreSQL + Flyway, OIDC/OAuth2 + JWT, OpenAPI, Testcontainers, Angular route guards, interceptors, E2E tests, Docker, CI/CD, structured logging, metrics and tracing.
