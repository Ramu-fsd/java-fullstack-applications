# Architecture overview

```mermaid
flowchart TB
  subgraph Browser
    B1[React Banking UI]
    B2[Angular Order UI]
    B3[React Customer 360 UI]
  end
  subgraph Services
    S1[Banking Spring Boot API :8080]
    S2[Order Spring Boot API :8081]
    S3[Customer Spring Boot API :8082]
  end
  B1 --> S1
  B2 --> S2
  B3 --> S3
  S1 --> D1[(H2 Banking)]
  S2 --> D2[(H2 Orders)]
  S3 --> D3[(H2 Customers)]
```

The three systems are intentionally independently runnable. This keeps local learning straightforward while still illustrating bounded domain responsibilities.
