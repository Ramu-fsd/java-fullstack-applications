# Threat Model

- Stale balance projections must never authorize a transfer without authoritative validation.\n- Concurrent transfers require locking or optimistic concurrency with retry-safe semantics.\n- Reconciliation must detect missing, duplicated and out-of-balance postings.

## Baseline controls
- Authenticate every non-public caller and authorize every sensitive action.
- Encrypt traffic and storage; manage keys/certificates outside application source.
- Minimize sensitive data in logs, traces, events and test fixtures.
- Validate input, enforce quotas and protect administrative interfaces.
- Test negative authorization cases and dependency-failure scenarios.
