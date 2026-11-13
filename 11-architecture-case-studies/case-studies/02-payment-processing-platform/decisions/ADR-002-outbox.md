# Transactional outbox for event publication

- **Status:** Proposed

## Context
Commit business state and outbox record in one database transaction; publish asynchronously and make consumers idempotent.

## Decision
Adopt this pattern where the stated business invariant and operational constraints apply. Validate against measured workload and platform capabilities.

## Consequences
Document migration, observability, support ownership and failure-recovery implications before implementation.
