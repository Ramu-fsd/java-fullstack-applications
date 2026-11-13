# Idempotency at the command boundary

- **Status:** Proposed

## Context
Persist key, request fingerprint and final/processing outcome. Reuse with a different payload is rejected; concurrent duplicate requests converge on one operation.

## Decision
Adopt this pattern where the stated business invariant and operational constraints apply. Validate against measured workload and platform capabilities.

## Consequences
Document migration, observability, support ownership and failure-recovery implications before implementation.
