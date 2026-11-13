# Threat Model

- A provider timeout is an ambiguous outcome, not proof of failure; query provider status before retrying a charge.\n- Poison events need quarantine/DLT, alerting and controlled replay.\n- Reconciliation compares internal records with provider and settlement reports.

## Baseline controls
- Authenticate every non-public caller and authorize every sensitive action.
- Encrypt traffic and storage; manage keys/certificates outside application source.
- Minimize sensitive data in logs, traces, events and test fixtures.
- Validate input, enforce quotas and protect administrative interfaces.
- Test negative authorization cases and dependency-failure scenarios.
