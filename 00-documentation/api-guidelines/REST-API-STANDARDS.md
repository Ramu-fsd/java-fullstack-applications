# REST API Standards

**Author:** Rama Boya | [GitHub](https://github.com/ramu-fsd) | [LinkedIn](https://www.linkedin.com/in/ramuboya)

## Resource naming

- Use nouns and plural resource names: `/api/v1/accounts`.
- Use lowercase kebab-case for multiword path segments.
- Use HTTP methods according to their semantics.
- Keep URLs resource-oriented; use action endpoints only when a domain operation cannot be represented clearly as a resource update.

## HTTP methods

| Method | Intended use |
|---|---|
| GET | Retrieve; safe and idempotent |
| POST | Create or invoke a non-idempotent operation |
| PUT | Replace a resource; idempotent |
| PATCH | Partially update a resource |
| DELETE | Delete; should be idempotent in effect |

## Status codes

- `200 OK`: successful retrieval/update with response
- `201 Created`: resource created; include `Location` when useful
- `202 Accepted`: asynchronous processing accepted
- `204 No Content`: successful operation with no response body
- `400 Bad Request`: malformed request
- `401 Unauthorized`: missing/invalid authentication
- `403 Forbidden`: authenticated but not authorized
- `404 Not Found`: resource absent or intentionally undisclosed
- `409 Conflict`: state/version conflict
- `422 Unprocessable Content`: semantically invalid request, if adopted consistently
- `429 Too Many Requests`: rate limit exceeded
- `500 Internal Server Error`: unexpected server failure
- `503 Service Unavailable`: temporary inability to serve

## Request and response design

- Use DTOs, explicit validation and stable field names.
- Include pagination metadata for collection endpoints.
- Define sorting/filtering syntax and maximum page size.
- Use ISO 8601 timestamps with explicit timezone semantics.
- Use a correlation/trace ID for supportability.
- Do not expose database entity internals or implementation details.

## Example

```http
GET /api/v1/employees?page=0&size=20&sort=lastName,asc
Accept: application/json
```

```json
{
  "content": [
    {
      "id": "emp-1001",
      "firstName": "Asha",
      "lastName": "Rao",
      "department": "Engineering"
    }
  ],
  "page": 0,
  "size": 20,
  "totalElements": 1,
  "totalPages": 1
}
```

## Compatibility

Document breaking changes. Prefer additive evolution and explicit deprecation periods. Validate API contracts in automated tests and publish OpenAPI documentation where appropriate.
