# Deployment reference architecture

```mermaid
flowchart TB
  DEV[Developer] --> GIT[Git repository]
  GIT --> J[Jenkins CI/CD]
  J --> TEST[Unit / integration / security checks]
  TEST --> REG[Container registry]
  REG --> OCP[OpenShift / Kubernetes]
  OCP --> SVC[Services and Routes / Ingress]
  SVC --> APP[Spring Boot APIs]
  CDN[CloudFront] --> WEB[S3 static frontend]
  WEB --> B[Browser]
  B --> CDN
  B --> SVC
  TF[Terraform] --> AWS[AWS networking and platform]
  AWS --> CDN
  AWS --> OCP
```

The diagram is a reference architecture; individual labs implement only selected components.
