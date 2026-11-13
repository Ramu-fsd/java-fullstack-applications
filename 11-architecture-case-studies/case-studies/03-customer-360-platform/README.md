# Customer 360 Platform

A unified customer view assembled from authoritative domain systems without creating an uncontrolled duplicate system of record.

## Architecture components
- Customer profile API
- Customer identity resolution service
- Domain systems: accounts, cards, loans, support
- API composition layer
- Kafka domain-event streams
- Customer 360 projection/read store
- Consent and privacy service
- Search/index layer with PII controls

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
