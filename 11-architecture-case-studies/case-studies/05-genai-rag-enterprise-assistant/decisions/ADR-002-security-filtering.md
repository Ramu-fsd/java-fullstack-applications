# Enforce authorization before retrieval

- **Status:** Proposed

## Context
Apply tenant, user/group and document ACL filters at retrieval time; never rely on the prompt to enforce permissions.

## Decision
Adopt this pattern where the stated business invariant and operational constraints apply. Validate against measured workload and platform capabilities.

## Consequences
Document migration, observability, support ownership and failure-recovery implications before implementation.
