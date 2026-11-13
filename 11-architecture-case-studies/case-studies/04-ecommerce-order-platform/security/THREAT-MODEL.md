# Threat Model

- Inventory reservation expiry and payment completion can race; define state transitions and reconciliation.\n- Compensation may fail and require a durable manual-review queue.\n- Do not trust client-submitted prices or inventory quantities.

## Baseline controls
- Authenticate every non-public caller and authorize every sensitive action.
- Encrypt traffic and storage; manage keys/certificates outside application source.
- Minimize sensitive data in logs, traces, events and test fixtures.
- Validate input, enforce quotas and protect administrative interfaces.
- Test negative authorization cases and dependency-failure scenarios.
