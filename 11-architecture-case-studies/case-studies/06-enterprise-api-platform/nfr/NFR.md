# Non-Functional Requirements

| Attribute | Design response |\n|---|---|\n| Availability | Redundant gateway/identity dependencies and cached signing keys within policy |\n| Latency | Bounded auth/network hops and measured gateway overhead |\n| Security | JWT validation, mTLS, least privilege, WAF and rate limits |\n| Operability | Certificate-expiry alerts, key-rotation runbooks and trace propagation |
