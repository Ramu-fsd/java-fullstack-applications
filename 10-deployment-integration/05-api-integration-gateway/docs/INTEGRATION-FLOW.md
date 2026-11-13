# Integration flow

```mermaid
flowchart LR
  B[Browser / Client] --> EDGE[DNS / WAF / Load Balancer]
  EDGE --> GW[API Gateway / Reverse Proxy]
  GW --> SVC[Spring Boot service]
  SVC --> DB[(Database)]
  SVC --> MQ[Event broker]
```

## Troubleshooting checklist
- DNS resolves to the expected endpoint.
- TLS certificate chain and hostname/SAN are valid.
- Load balancer target health is green.
- Gateway route/path rewrite matches the backend context path.
- Forwarded headers are configured and trusted only from known proxies.
- Authentication issuer, audience, JWKS reachability, and scopes are correct.
- Timeouts and payload limits are consistent across layers.
- Correlation ID is propagated and logged.
