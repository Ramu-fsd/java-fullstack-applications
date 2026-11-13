# Architecture

```mermaid
flowchart LR
  U[Service agent] --> UI[React Customer 360]
  UI --> API[Customer API]
  API --> S[Customer query service]
  S --> R[Customer repository]
  R --> DB[(Customer store)]
  API -. future aggregation .-> A[Accounts service]
  API -. future aggregation .-> P[Products service]
  API -. future aggregation .-> I[Interactions service]
```

The current implementation is a single-service read model. The dashed integrations are extension points, not implemented dependencies.
