# Threat Model

- Retrieved documents are untrusted input; defend against indirect prompt injection and tool misuse.\n- Embedding/index updates must respect document deletion and permission changes.\n- Evaluate hallucination, retrieval misses, data leakage and model/provider changes before release.

## Baseline controls
- Authenticate every non-public caller and authorize every sensitive action.
- Encrypt traffic and storage; manage keys/certificates outside application source.
- Minimize sensitive data in logs, traces, events and test fixtures.
- Validate input, enforce quotas and protect administrative interfaces.
- Test negative authorization cases and dependency-failure scenarios.
