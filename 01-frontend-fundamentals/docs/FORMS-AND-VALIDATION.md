# Forms and Validation

## Principles

- Use labels, help text and accessible error associations.
- Validate required fields, formats, lengths and ranges on the client for fast feedback.
- Repeat all security and business validation on the backend.
- Normalize values consistently; do not silently alter meaningful user input.
- Prevent duplicate submissions while a request is in progress.
- Preserve entered values when a recoverable server error occurs.

## Example employee form rules

| Field | Example rule |
|---|---|
| First name | Required; 2–80 characters |
| Last name | Required; 2–80 characters |
| Email | Required; valid email format |
| Department | Required; must match an allowed domain value |

These are illustrative rules. The backend contract is authoritative.

## UX checklist

- Focus the first invalid field when appropriate.
- Announce errors to assistive technology.
- Show server-side field errors beside their fields.
- Disable or guard duplicate submission.
- Provide a clear success state and next action.
