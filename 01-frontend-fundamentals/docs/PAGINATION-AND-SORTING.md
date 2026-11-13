# Pagination and Sorting

## Why server-side pagination?

Large datasets should not be downloaded in full to the browser. Server-side pagination bounds response size and database work.

## Example request

```http
GET /api/v1/employees?page=0&size=10&sort=lastName,asc
```

## Example response

```json
{
  "content": [],
  "page": 0,
  "size": 10,
  "totalElements": 0,
  "totalPages": 0
}
```

## Implementation rules

- Use zero-based or one-based page numbering consistently and document it.
- Enforce a maximum page size on the backend.
- Whitelist sortable fields; never concatenate arbitrary client input into SQL.
- Add a deterministic tie-breaker to sorting when stable page boundaries matter.
- Reset to the first page when filters change.
- Cancel or ignore stale requests when the user changes page/filter quickly.
- Consider cursor pagination for very large or frequently changing datasets.
