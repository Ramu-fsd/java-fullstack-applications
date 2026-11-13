# Security design

```mermaid
flowchart LR
 B[Browser UI] -->|Authorization: Bearer JWT| API[Spring Boot Resource Server]
 API -->|issuer discovery + JWKS| IDP[Keycloak / OIDC Provider]
 API --> AUTH[JWT signature, issuer, time validation]
 AUTH --> Z[Role converter: realm_access.roles]
 Z --> M[URL and method authorization]
```

## Trust boundaries
- The identity provider authenticates the user and issues signed tokens.
- The API validates signature and standard JWT claims; it does not trust decoded-but-unverified token contents.
- Role claims are mapped to Spring `ROLE_*` authorities.
- Method-level authorization protects sensitive operations independently of UI behavior.

## Production hardening
- Use TLS end-to-end and private network paths where appropriate.
- Use short-lived access tokens and refresh-token protections at the identity provider.
- Define audience validation for each API; issuer validation alone is not a substitute for audience validation.
- Use least-privilege realm/client roles and avoid broad admin roles.
- Add audit events for privileged operations and denied access.
- Keep secrets in a managed secret store; never place client secrets in browser code.
