# Certificate lifecycle

1. **Identity:** define a stable workload identity (service name, namespace, environment, or SPIFFE ID).
2. **Issuance:** use an approved internal CA or workload identity system; avoid hand-managed long-lived certificates.
3. **Validation:** verify trust chain, SAN identity, validity window, EKU (`clientAuth`/`serverAuth`), and revocation policy.
4. **Storage:** keep private keys in a protected keystore or workload agent; restrict file and process access.
5. **Rotation:** automate renewal well before expiry; support overlapping trust/key material during rollout.
6. **Revocation:** define response for compromised keys and CA incidents.
7. **Monitoring:** alert on expiry windows, issuance failures, unexpected identities, and handshake failures.

Never commit private keys, production certificates, or keystore passwords to source control.
