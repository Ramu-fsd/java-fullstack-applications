# Keep domain ownership in source systems

- **Status:** Proposed

## Context
Customer 360 is a read model and orchestration layer; changes are routed to owning domains.

## Decision
Adopt this pattern where the stated business invariant and operational constraints apply. Validate against measured workload and platform capabilities.

## Consequences
Document migration, observability, support ownership and failure-recovery implications before implementation.
