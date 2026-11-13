# API Contract Overview

| Concern | Platform policy |\n|---|---|\n| Authentication | OIDC/OAuth2 access tokens; validate issuer, audience, signature and expiry |\n| Authorization | Scope/role plus resource-level checks in owning service |\n| Transport | TLS at public edge; mTLS on selected internal service links |\n| Abuse protection | Per-client quotas, burst limits and payload limits |\n| Audit | Correlation ID, principal, decision and outcome; avoid logging tokens/PII |

## Contract rules
- Version public APIs and make additive changes backward-compatible.
- Return stable error codes and a correlation identifier.
- Validate input at the boundary and enforce authorization at the resource.
- Document pagination, sorting, filtering and idempotency behavior.
- Publish OpenAPI specifications alongside implementation changes.
