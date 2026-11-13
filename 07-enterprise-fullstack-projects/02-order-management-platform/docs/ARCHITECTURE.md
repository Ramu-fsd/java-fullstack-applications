# Architecture

```mermaid
flowchart LR
  U[Operations user] --> UI[Angular standalone UI]
  UI -->|REST| API[Spring Boot API]
  API --> S[Order service]
  S --> R[Spring Data JPA]
  R --> DB[(H2)]
```

The service layer owns the order state machine. The UI only offers actions that are valid for the current status; the backend remains authoritative.
