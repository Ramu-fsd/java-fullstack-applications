# Ledger as source of truth

- **Status:** Proposed

## Context
Account balance is derived from posted ledger entries or a controlled balance projection. Do not allow multiple services to independently mutate authoritative balances.

## Decision
Adopt this pattern where the stated business invariant and operational constraints apply. Validate against measured workload and platform capabilities.

## Consequences
Document migration, observability, support ownership and failure-recovery implications before implementation.
