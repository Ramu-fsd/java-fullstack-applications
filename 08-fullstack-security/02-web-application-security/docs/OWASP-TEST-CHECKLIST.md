# OWASP-oriented test checklist

- [ ] Broken access control: change IDs, roles, tenant IDs, and object references.
- [ ] Cryptographic failures: inspect TLS, secret storage, token validation, and key rotation.
- [ ] Injection: parameterize database queries and validate input by context.
- [ ] Insecure design: document abuse cases, rate limits, and business invariants.
- [ ] Security misconfiguration: verify headers, CORS, debug endpoints, and default credentials.
- [ ] Vulnerable components: scan dependencies, container images, and build artifacts.
- [ ] Authentication failures: test brute-force controls, session invalidation, MFA policy, and recovery flows.
- [ ] Integrity failures: protect CI/CD, artifact provenance, and dependency sources.
- [ ] Logging failures: log security events without secrets or unnecessary PII.
- [ ] SSRF: allowlist destinations and restrict egress for URL-fetching features.
