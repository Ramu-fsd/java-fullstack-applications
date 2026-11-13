# Digital Banking Platform

Reference architecture for customer accounts, balances, beneficiary management and internal transfers, with clear ledger ownership and strong transactional invariants.

## Architecture components
- Web/mobile channel and edge WAF
- API gateway and identity provider
- Customer, account and transfer services
- Double-entry ledger service
- Relational database with transactional boundaries
- Outbox publisher and Kafka event backbone
- Fraud/risk adapter and notification service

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
