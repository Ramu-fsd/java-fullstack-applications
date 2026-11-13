# API Contract Overview

| Operation | Endpoint | Notes |\n|---|---|---|\n| Ask question | `POST /v1/assistant/query` | Auth context, question, conversation reference |\n| Feedback | `POST /v1/assistant/feedback` | Rating and optional issue category |\n| Ingestion status | `GET /v1/knowledge/jobs/{id}` | Restricted operational endpoint |

## Contract rules
- Version public APIs and make additive changes backward-compatible.
- Return stable error codes and a correlation identifier.
- Validate input at the boundary and enforce authorization at the resource.
- Document pagination, sorting, filtering and idempotency behavior.
- Publish OpenAPI specifications alongside implementation changes.
