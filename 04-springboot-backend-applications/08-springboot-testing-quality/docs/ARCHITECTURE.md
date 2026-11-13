# Architecture – Testing and Quality

```mermaid
flowchart LR
  Client[API Client] --> API[Spring Boot REST API]
  API --> Domain[Application / Domain Layer]
  Domain --> Adapter[Infrastructure Adapter]
  Adapter --> Dependency[(Database / Broker / Cache / Partner)]
  API --> Obs[Actuator / Micrometer / Logs]
```

## Design focus
JUnit 5, Mockito, MockMvc, repository tests and Testcontainers patterns

## Quality attributes
- Secure by default and least privilege.
- Explicit error contracts and observability.
- Bounded resource usage and dependency timeouts.
- Automated tests at unit, integration and contract boundaries.
