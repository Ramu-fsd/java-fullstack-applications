# Enterprise security architecture reference

```mermaid
flowchart TB
 U[User / Browser] --> WAF[WAF / Edge]
 WAF --> GW[API Gateway]
 GW --> IDP[OIDC Identity Provider]
 GW --> SVC[Application services]
 SVC <-->|mTLS + workload identity| INT[Internal services]
 SVC --> VAULT[Secrets manager]
 SVC --> AUDIT[Security audit / SIEM]
```

## Controls by layer
- Edge: WAF, DDoS controls, TLS, rate limits.
- Identity: OIDC, MFA policy, token lifetime, key rotation.
- API: JWT validation, audience/issuer checks, authorization, schema validation.
- Workload: mTLS, service identity, least privilege, network policy.
- Secrets: managed storage, rotation, access audit, no source-control secrets.
- Data: encryption, masking, access control, retention, backups.
- Operations: immutable audit events, alerting, vulnerability management, incident response.
