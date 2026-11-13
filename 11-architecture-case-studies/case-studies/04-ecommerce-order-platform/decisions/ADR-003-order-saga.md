# Orchestrate cross-service workflow

- **Status:** Proposed

## Context
Track each step, timeout and compensation; expose pending/failed states rather than pretending a distributed transaction is atomic.

## Decision
Adopt this pattern where the stated business invariant and operational constraints apply. Validate against measured workload and platform capabilities.

## Consequences
Document migration, observability, support ownership and failure-recovery implications before implementation.
