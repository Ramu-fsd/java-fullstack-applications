# Saga for cross-provider workflows

- **Status:** Proposed

## Context
Model explicit states, timeouts and compensating actions. Never assume distributed rollback can undo an external provider action.

## Decision
Adopt this pattern where the stated business invariant and operational constraints apply. Validate against measured workload and platform capabilities.

## Consequences
Document migration, observability, support ownership and failure-recovery implications before implementation.
