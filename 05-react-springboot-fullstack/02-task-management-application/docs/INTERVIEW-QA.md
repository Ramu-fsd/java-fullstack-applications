# Interview Q&A – Task Management Application

1. **How does React call Spring Boot?** A typed API module uses Fetch to call REST endpoints and deserialize JSON.
2. **Why isolate API calls?** It centralizes base URL and error handling and keeps components focused on UI state.
3. **Why DTOs?** They decouple the public API contract from persistence entities.
4. **How is CORS handled?** Spring MVC explicitly allows the local Vite origin for API paths; production should use trusted environment-specific origins.
5. **Where should business rules live?** In backend services/domain objects, not React components or controller methods.
6. **How would you secure it?** OIDC login, Spring Security OAuth2 Resource Server JWT validation, server-side authorization, TLS and secret management.
7. **How to productionize?** PostgreSQL migrations, Testcontainers, browser E2E, Docker, CI/CD, structured logs, metrics and tracing.
