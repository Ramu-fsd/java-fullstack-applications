# Threat Model

- Identity collisions can expose another customer's data; fail closed on uncertain identity.\n- Projection lag must be visible to users and monitored.\n- Data retention/deletion must propagate to indexes, caches and derived stores.

## Baseline controls
- Authenticate every non-public caller and authorize every sensitive action.
- Encrypt traffic and storage; manage keys/certificates outside application source.
- Minimize sensitive data in logs, traces, events and test fixtures.
- Validate input, enforce quotas and protect administrative interfaces.
- Test negative authorization cases and dependency-failure scenarios.
