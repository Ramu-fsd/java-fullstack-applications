# E-commerce Order Platform

Order lifecycle design coordinating pricing, inventory reservation, payment and fulfilment through a saga.

## Architecture components
- Storefront and API gateway
- Cart and pricing service
- Order service
- Inventory service
- Payment service
- Fulfilment/shipping adapter
- Kafka event backbone
- Order read model and notification service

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
