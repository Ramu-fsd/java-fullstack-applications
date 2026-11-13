# Use mTLS for workload identity

- **Status:** Proposed

## Context
Use managed internal certificates for service-to-service trust; browser-to-public-edge TLS remains distinct from internal mTLS.

## Decision
Adopt this pattern where the stated business invariant and operational constraints apply. Validate against measured workload and platform capabilities.

## Consequences
Document migration, observability, support ownership and failure-recovery implications before implementation.
