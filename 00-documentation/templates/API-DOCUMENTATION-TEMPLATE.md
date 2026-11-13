# API Documentation – Service Name

## Overview

- **Base URL:** `http://localhost:<port>`
- **API version:** `v1`
- **Authentication:** Describe the selected scheme
- **OpenAPI:** Link the generated specification, if available

## Endpoint

### `GET /api/v1/resources`

**Purpose:** Describe the operation.

**Authorization:** Required roles/scopes.

**Query parameters:**

| Name | Type | Required | Description |
|---|---|---|---|
| page | integer | No | Zero-based page |
| size | integer | No | Page size with documented maximum |

**Example request:**

```bash
curl -i "http://localhost:<port>/api/v1/resources?page=0&size=20"
```

**Success response:**

```json
{
  "content": [],
  "page": 0,
  "size": 20,
  "totalElements": 0,
  "totalPages": 0
}
```

**Error responses:**

| Status | Meaning | Application code |
|---|---|---|
| 400 | Invalid request | |
| 401 | Authentication required | |
| 403 | Access denied | |
| 404 | Resource not found | |
| 409 | State conflict | |
| 500 | Unexpected server error | |

## Validation

Document required fields, formats, ranges and business rules.

## Idempotency and retries

Describe whether the operation is safe to retry and how duplicate submissions are handled.

## Rate limits

Document limits and `429` behavior, if applicable.

## Changelog

| Version | Date | Change |
|---|---|---|
| v1 | YYYY-MM-DD | Initial release |
