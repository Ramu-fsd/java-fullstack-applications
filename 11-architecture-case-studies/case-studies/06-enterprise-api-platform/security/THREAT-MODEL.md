# Threat Model

- A valid JWT does not imply authorization for every resource or action.\n- Certificate expiry or trust-chain drift can cause broad service outages; automate renewal and alert on expiry.\n- Public browser clients generally use HTTPS to the edge; mTLS is typically applied between managed workloads or clients capable of holding certificates.

## Baseline controls
- Authenticate every non-public caller and authorize every sensitive action.
- Encrypt traffic and storage; manage keys/certificates outside application source.
- Minimize sensitive data in logs, traces, events and test fixtures.
- Validate input, enforce quotas and protect administrative interfaces.
- Test negative authorization cases and dependency-failure scenarios.
