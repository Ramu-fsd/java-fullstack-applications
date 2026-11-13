# Threat Model – [System]

## Assets
Credentials, tokens, personal data, financial data, business events, signing keys and audit records.

## Trust boundaries
Browser/mobile client, edge/WAF, API gateway, service mesh/network, application services, databases, event broker and external providers.

## Entry points
Public APIs, internal APIs, admin interfaces, event consumers, file uploads, webhooks and operational tooling.

## Threat scenarios
| Threat | Example | Mitigation | Verification |
|---|---|---|---|
| Spoofing | Forged service identity | OIDC/mTLS, workload identity | Negative auth tests |
| Tampering | Modified event payload | TLS, signatures where needed, schema validation | Contract/security tests |
| Repudiation | Disputed transfer action | Immutable audit trail and correlation IDs | Audit review |
| Information disclosure | PII in logs | Data minimization and masking | Log scanning |
| Denial of service | Request/consumer flood | Rate limits, quotas, back-pressure | Load/abuse tests |
| Elevation of privilege | Over-broad role | Least privilege and scoped authorization | Access-control tests |

## Residual risks and owners
Document accepted risks, compensating controls and review dates.
