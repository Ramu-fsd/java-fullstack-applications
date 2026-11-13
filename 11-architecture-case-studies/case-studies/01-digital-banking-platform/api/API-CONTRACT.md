# API Contract Overview

| Operation | Endpoint | Key controls |\n|---|---|---|\n| Get accounts | `GET /v1/accounts` | Customer-scoped authorization |\n| Get balance | `GET /v1/accounts/{id}/balance` | Freshness and currency explicit |\n| Create transfer | `POST /v1/transfers` | Idempotency key, limits, step-up auth as required |\n| Get transfer | `GET /v1/transfers/{id}` | Ownership check and stable status model |

## Contract rules
- Version public APIs and make additive changes backward-compatible.
- Return stable error codes and a correlation identifier.
- Validate input at the boundary and enforce authorization at the resource.
- Document pagination, sorting, filtering and idempotency behavior.
- Publish OpenAPI specifications alongside implementation changes.
