# Container View – Enterprise GenAI RAG Assistant

```mermaid
flowchart TB
  UI[Channel / Consumer] --> GW[API Gateway]
  GW --> APP[Domain API / Orchestrator]
  APP --> DB[(Transactional Database)]
  APP --> OUT[Outbox]
  OUT --> BUS[Kafka / Event Backbone]
  BUS --> PROJ[Projection / Integration Consumers]
  APP --> EXT[External Dependencies]
  APP --> TEL[Telemetry Pipeline]
```

## Boundary guidance
- Keep domain logic out of the gateway.
- Separate transactional writes from read-optimized projections.
- Apply bounded timeouts and explicit failure contracts to external dependencies.
- Prefer asynchronous integration when the caller does not need an immediate downstream result.
