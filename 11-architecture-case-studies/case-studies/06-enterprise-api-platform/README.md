# Enterprise API Platform

A secure API entry and service-to-service access pattern for enterprise applications with centralized policy and distributed ownership.

## Architecture components
- DNS and edge WAF
- Load balancer and API gateway
- OIDC identity provider such as PingFederate
- JWT validation and authorization policy
- Service workloads on OpenShift on AWS
- mTLS using internal PKI
- HashiCorp Vault for secrets and certificate lifecycle integration
- Rate limiting, audit and observability

## Review order
1. `architecture/context.md`
2. `architecture/container-view.md`
3. `architecture/sequence.mmd`
4. `api/API-CONTRACT.md`
5. `nfr/NFR.md`
6. `security/THREAT-MODEL.md`
7. `decisions/` and `operations/RUNBOOK.md`

## Interview prompts
- What is the system of record and who owns each invariant?
- Which calls are synchronous and which are event-driven? Why?
- How do you make retries safe?
- What happens during a partial dependency failure?
- Which NFR is most difficult to satisfy, and what trade-off did you make?
- How would you validate the design before production?
