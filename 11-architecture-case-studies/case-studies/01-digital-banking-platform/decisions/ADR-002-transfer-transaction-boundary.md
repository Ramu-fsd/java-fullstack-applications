# Transfer posting boundary

- **Status:** Proposed

## Context
Debit and credit entries for an internal transfer are committed atomically in one ledger transaction. Cross-system transfers use an explicit workflow and reconciliation.

## Decision
Adopt this pattern where the stated business invariant and operational constraints apply. Validate against measured workload and platform capabilities.

## Consequences
Document migration, observability, support ownership and failure-recovery implications before implementation.
