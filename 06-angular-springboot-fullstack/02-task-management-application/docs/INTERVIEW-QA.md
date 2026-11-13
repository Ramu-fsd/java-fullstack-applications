# Interview Q&A

1. **Why standalone Angular components?** They reduce NgModule ceremony and make dependencies explicit at the component boundary.
2. **What are Signals?** A reactive state primitive that tracks reads and updates dependent computations/views.
3. **Why an injectable API service?** It separates transport concerns from UI rendering and improves testability.
4. **Why Spring DTOs?** They decouple public contracts from JPA persistence entities.
5. **Where do business rules belong?** In application services/domain models, not Angular templates or REST controller methods.
6. **How is CORS configured?** Spring MVC allows the local Angular dev origin; production should use a strict environment-specific allow-list.
7. **How would you secure it?** OIDC/OAuth2, JWT validation, route guards for UX and server-side authorization for actual enforcement.
8. **How to productionize?** PostgreSQL migrations, Testcontainers, E2E tests, CI/CD, observability and secure runtime configuration.
