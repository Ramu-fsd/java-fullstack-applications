# Hybrid composition and CQRS

- **Status:** Proposed

## Context
Use API composition for low-volume freshness-sensitive sections and projections for high-volume dashboard reads.

## Decision
Adopt this pattern where the stated business invariant and operational constraints apply. Validate against measured workload and platform capabilities.

## Consequences
Document migration, observability, support ownership and failure-recovery implications before implementation.
