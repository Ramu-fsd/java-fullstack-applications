# Frontend–Backend Integration

## Responsibility boundaries

**Frontend**
- Renders data and captures user intent.
- Performs client-side validation for usability.
- Sends HTTP requests through a centralized API layer.
- Handles loading, empty, success and error states.
- Does not own authorization decisions or trusted business rules.

**Backend**
- Authenticates and authorizes every protected operation.
- Validates requests independently.
- Enforces business invariants and data integrity.
- Applies transactions, persistence and audit rules.
- Returns stable API contracts and safe error details.

## Recommended request path

1. A page/component invokes a feature-level service.
2. The service calls a shared API client or Angular HttpClient.
3. Cross-cutting behavior adds correlation/authentication headers.
4. The Spring Boot API authenticates, authorizes, validates and executes the use case.
5. The API returns a documented response or Problem Details error.
6. The frontend maps the result into UI state.

## Design rules

- Keep HTTP calls out of presentation components where practical.
- Define TypeScript interfaces for request and response contracts.
- Centralize base URL, headers and error normalization.
- Do not retry non-idempotent operations automatically.
- Use cancellation for obsolete searches and page changes.
- Treat client validation as convenience, not a security boundary.
- Avoid returning persistence entities directly from the backend.
