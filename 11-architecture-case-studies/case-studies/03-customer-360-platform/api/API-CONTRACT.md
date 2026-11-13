# API Contract Overview

| Operation | Endpoint | Notes |\n|---|---|---|\n| Customer overview | `GET /v1/customers/{id}/overview` | Aggregated view with source timestamps |\n| Search customers | `GET /v1/customers?query=` | Role-scoped, masked results and audit |\n| Refresh projection | Internal event/command | Authorized operational action |

## Contract rules
- Version public APIs and make additive changes backward-compatible.
- Return stable error codes and a correlation identifier.
- Validate input at the boundary and enforce authorization at the resource.
- Document pagination, sorting, filtering and idempotency behavior.
- Publish OpenAPI specifications alongside implementation changes.
