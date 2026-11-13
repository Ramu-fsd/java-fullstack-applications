# Validate tokens at the trust boundary

- **Status:** Proposed

## Context
Validate issuer, audience, signature, expiry and required claims; services still enforce business authorization.

## Decision
Adopt this pattern where the stated business invariant and operational constraints apply. Validate against measured workload and platform capabilities.

## Consequences
Document migration, observability, support ownership and failure-recovery implications before implementation.
