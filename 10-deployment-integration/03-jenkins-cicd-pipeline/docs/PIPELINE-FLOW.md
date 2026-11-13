# Pipeline flow

```mermaid
flowchart LR
  A[Commit / Pull Request] --> B[Checkout]
  B --> C[Backend tests]
  C --> D[Frontend build]
  D --> E[Build container]
  E --> F[Security scan]
  F --> G[Push immutable image]
  G --> H{Deploy approved?}
  H -->|Yes| I[Update workload]
  H -->|No| J[Stop after artifact]
  I --> K[Rollout verification]
```
