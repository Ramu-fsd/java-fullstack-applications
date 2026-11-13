# API Error Handling

**Author:** Rama Boya | [GitHub](https://github.com/ramu-fsd) | [LinkedIn](https://www.linkedin.com/in/ramuboya)

Use a consistent error representation across APIs. RFC 9457 Problem Details is a strong default for HTTP APIs.

## Example

```json
{
  "type": "https://api.example.com/problems/validation-error",
  "title": "Request validation failed",
  "status": 400,
  "detail": "One or more fields are invalid.",
  "instance": "/api/v1/employees",
  "code": "EMPLOYEE_VALIDATION_FAILED",
  "traceId": "4bf92f3577b34da6"
}
```

Optional field-level validation details may be added using a documented extension, for example an `errors` array containing field and reason codes.

## Rules

- Keep `type`, `title`, `status` and `detail` safe for client consumption.
- Use stable application error codes for programmatic handling.
- Do not return stack traces, SQL, internal hostnames or secrets.
- Do not expose whether a protected resource exists when that would leak information.
- Log the exception and trace ID server-side with appropriate redaction.
- Map known domain errors to deliberate HTTP statuses.
- Do not convert every exception into `400`; unexpected failures should remain server errors.
- Avoid logging full payment, identity or authentication payloads.

## Frontend behavior

- Show a useful, non-technical message.
- Preserve field-level validation feedback.
- Provide retry only when the operation is safe or protected by idempotency.
- Do not automatically retry authorization, validation or other permanent failures.
