# Deployment patterns

## TLS termination options
- **Ingress/gateway termination:** simplifies centralized policy, but traffic from gateway to service needs a separate trust decision.
- **Re-encryption:** gateway validates the upstream server certificate and establishes a new TLS session.
- **End-to-end mTLS:** client workload identity is authenticated at the application endpoint or mesh sidecar.
- **Service mesh:** automates workload certificates and rotation, but requires mesh identity, policy, and operational expertise.

## Architecture questions
- Which component owns certificate issuance?
- Which identity is authorized to call each endpoint?
- Where does TLS terminate, and what protects the next hop?
- How are trust bundles distributed and rotated?
- How are revocation and emergency compromise handled?
- How are certificate expiry and handshake failures monitored?
