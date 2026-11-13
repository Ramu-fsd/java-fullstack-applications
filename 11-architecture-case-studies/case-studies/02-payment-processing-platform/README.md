# Payment Processing Platform

Event-driven payment orchestration covering authorization, posting, provider interaction, settlement and reconciliation.

## Architecture components
- Merchant/channel API
- Payment orchestration service
- Idempotency store
- Risk and compliance adapters
- Payment provider connectors
- Ledger/posting service
- Transactional outbox
- Kafka topics and consumer groups
- Settlement and reconciliation service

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
