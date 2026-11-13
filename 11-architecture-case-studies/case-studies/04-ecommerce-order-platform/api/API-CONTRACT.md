# API Contract Overview

| Operation | Endpoint | Notes |\n|---|---|---|\n| Place order | `POST /v1/orders` | Idempotency key and price snapshot |\n| Get order | `GET /v1/orders/{id}` | Customer ownership and lifecycle state |\n| Cancel order | `POST /v1/orders/{id}/cancellations` | State-dependent compensation |

## Contract rules
- Version public APIs and make additive changes backward-compatible.
- Return stable error codes and a correlation identifier.
- Validate input at the boundary and enforce authorization at the resource.
- Document pagination, sorting, filtering and idempotency behavior.
- Publish OpenAPI specifications alongside implementation changes.
