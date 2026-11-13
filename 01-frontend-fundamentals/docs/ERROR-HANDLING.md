# Frontend Error Handling

## UI states

Every data-driven view should account for:
- Initial/loading state
- Success state
- Empty state
- Validation error
- Authentication/authorization error
- Network or timeout failure
- Unexpected server failure

## HTTP status handling

| Status | Typical frontend behavior |
|---|---|
| 400 / 422 | Show safe validation feedback |
| 401 | Start sign-in/session recovery flow |
| 403 | Show access-denied state |
| 404 | Show not-found state |
| 409 | Explain conflict and refresh relevant data |
| 429 | Respect Retry-After when supplied |
| 5xx | Show a safe message and support reference ID |

## Rules

- Normalize errors in one shared place.
- Display user-safe messages, not raw stack traces or HTML.
- Preserve field-level errors when the API provides them.
- Include a correlation/trace ID in support diagnostics when available.
- Do not log tokens, passwords, payment details or sensitive personal data.
- Retry only when safe; POST requests need idempotency support before retrying automatically.
