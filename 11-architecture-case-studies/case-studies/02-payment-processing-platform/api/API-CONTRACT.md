# API Contract Overview

| Operation | Endpoint | Contract considerations |\n|---|---|---|\n| Initiate payment | `POST /v1/payments` | Idempotency-Key, amount/currency, merchant scope |\n| Get payment | `GET /v1/payments/{id}` | Stable lifecycle state and timestamps |\n| Cancel payment | `POST /v1/payments/{id}/cancellations` | Allowed-state validation and provider capability |\n| Webhook | `POST /v1/provider-events` | Signature validation, replay protection, deduplication |

## Contract rules
- Version public APIs and make additive changes backward-compatible.
- Return stable error codes and a correlation identifier.
- Validate input at the boundary and enforce authorization at the resource.
- Document pagination, sorting, filtering and idempotency behavior.
- Publish OpenAPI specifications alongside implementation changes.
