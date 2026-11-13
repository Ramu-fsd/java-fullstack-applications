# Use RAG for frequently changing private knowledge

- **Status:** Proposed

## Context
RAG keeps source documents governable and supports citations; fine-tuning is not a substitute for access control or current facts.

## Decision
Adopt this pattern where the stated business invariant and operational constraints apply. Validate against measured workload and platform capabilities.

## Consequences
Document migration, observability, support ownership and failure-recovery implications before implementation.
