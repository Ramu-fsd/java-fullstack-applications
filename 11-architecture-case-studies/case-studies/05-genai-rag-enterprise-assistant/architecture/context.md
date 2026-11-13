# System Context – Enterprise GenAI RAG Assistant

```mermaid
flowchart LR
  User[Customer / Employee / Partner] --> Channel[Web or API Client]
  Channel --> Edge[WAF / API Gateway]
  Edge --> Core[Core Domain Services]
  Core --> Data[(Authoritative Data Stores)]
  Core --> Events[Event Backbone]
  Events --> Consumers[Read Models / Integrations]
  Core --> Obs[Logs / Metrics / Traces]
```

## Context notes
- Clients authenticate through the enterprise identity boundary.
- Domain services own business rules and authoritative writes.
- Events communicate committed business facts to downstream consumers.
- Operational telemetry must carry correlation and trace identifiers.
