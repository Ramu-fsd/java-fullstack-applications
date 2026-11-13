# Coding Standards

**Author:** Rama Boya | [GitHub](https://github.com/ramu-fsd) | [LinkedIn](https://www.linkedin.com/in/ramuboya)

## 1. General principles

- Prefer readable, intention-revealing code over clever code.
- Keep methods and components focused on one responsibility.
- Avoid premature abstraction and unnecessary dependencies.
- Make failure modes explicit; do not silently swallow exceptions.
- Use immutable data where practical.
- Document *why* a non-obvious decision exists, not what the code plainly does.

## 2. Java 21 and Spring Boot

### Naming and design
- Packages use lowercase names; classes use `PascalCase`; methods and fields use `camelCase`.
- Constants use `UPPER_SNAKE_CASE`.
- Use constructor injection; avoid field injection.
- Keep controllers thin: HTTP mapping, request validation and response mapping only.
- Put business rules in services/domain objects, not controllers or repositories.
- Use DTOs at API boundaries; do not expose persistence entities directly.
- Prefer records for suitable immutable request/response models.
- Use `BigDecimal` for monetary values and define currency/scale rules explicitly.
- Use `Instant` for timestamps representing a point in time; define timezone semantics at API boundaries.
- Use `Optional` primarily for return values where absence is meaningful; avoid using it for entity fields or method parameters without a clear reason.

### Error handling and validation
- Validate incoming data at the boundary using Bean Validation.
- Use centralized exception handling with `@RestControllerAdvice`.
- Return stable machine-readable error codes; never return stack traces to clients.
- Preserve the original cause when wrapping exceptions.
- Do not use exceptions for ordinary control flow.

### Persistence and transactions
- Define transaction boundaries at service/use-case level.
- Keep transactions short; do not make remote HTTP calls inside database transactions unless explicitly justified.
- Avoid N+1 queries; inspect generated SQL and use fetch strategies/projections deliberately.
- Use database constraints as a final integrity boundary.
- Use optimistic or pessimistic locking based on contention and consistency requirements.
- Use migrations (for example Flyway or Liquibase) rather than relying on ad hoc schema changes.

### Concurrency and performance
- Choose concurrency models based on workload and downstream capacity.
- Virtual threads do not remove database connection, rate-limit or remote-service constraints.
- Bound queues, pools and retries; avoid unbounded resource growth.
- Measure before optimizing. Record workload, baseline, target and observed results.

## 3. React and TypeScript

- Enable TypeScript strict mode.
- Use function components and hooks.
- Keep components focused; extract reusable UI only when the abstraction is clear.
- Keep API access in a dedicated client/service layer.
- Model loading, success, empty and error states explicitly.
- Avoid duplicating server state in global client state without a reason.
- Keep secrets out of browser bundles; frontend environment variables are public.
- Use semantic HTML, keyboard-accessible controls and meaningful labels.
- Clean up subscriptions, timers and event listeners in effects.
- Add tests for user-visible behavior rather than implementation details.

## 4. Angular and TypeScript

- Prefer standalone components and the current project-supported Angular conventions.
- Use strict TypeScript and typed reactive forms where appropriate.
- Keep components focused on presentation and interaction.
- Put HTTP access in injectable services.
- Use interceptors for cross-cutting HTTP concerns such as authentication headers and correlation IDs.
- Use route guards for navigation experience, not as the only authorization boundary.
- Unsubscribe from long-lived streams or use lifecycle-aware APIs such as `takeUntilDestroyed`.
- Use Signals and RxJS according to the state/event problem; do not mix patterns without a reason.
- Apply accessible labels, keyboard navigation and semantic markup.

## 5. Security and configuration

- Never commit passwords, API keys, access tokens, certificates or private keys.
- Validate and encode untrusted input at the correct boundary.
- Enforce authorization on the backend for every protected operation.
- Apply least privilege to service accounts and database users.
- Use secure cookie, CORS, CSRF and token settings appropriate to the authentication model.
- Log security-relevant events without logging secrets or sensitive payloads.

## 6. Code review checklist

- Does the change solve the stated requirement?
- Are edge cases and failure paths handled?
- Are tests meaningful and deterministic?
- Are authorization and data exposure checked?
- Are queries and remote calls efficient?
- Are logs useful and free of sensitive data?
- Is documentation/configuration updated?
- Is the change small enough to review safely?
