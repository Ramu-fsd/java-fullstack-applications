# 10 – Deployment & Integration

A hands-on portfolio category for packaging, deploying, integrating, and operating Java full-stack applications across local Docker, Kubernetes/OpenShift, Jenkins CI/CD, and AWS infrastructure.

## Labs
1. `01-docker-containerization` – multi-stage Dockerfiles for Spring Boot and React/Vite, Docker Compose, health checks, and non-root runtime guidance.
2. `02-kubernetes-openshift-deployment` – Kubernetes manifests, OpenShift-compatible deployment guidance, probes, resources, ConfigMaps, Secrets, Services, Routes, and HPA.
3. `03-jenkins-cicd-pipeline` – Jenkins declarative pipeline for Java + React, test gates, image build/push, and deployment stages.
4. `04-aws-terraform-infrastructure` – Terraform baseline for VPC, public/private subnets, security groups, and S3 static frontend hosting.
5. `05-api-integration-gateway` – Nginx reverse-proxy routing example, environment configuration, and integration troubleshooting guide.

## Recommended order
Docker → Kubernetes/OpenShift → Jenkins pipeline → Terraform/AWS → API gateway integration.

## Prerequisites
- Java 21 and Maven 3.9+
- Node.js 20+ and npm
- Docker Desktop
- kubectl; OpenShift `oc` CLI optional
- Jenkins with Docker/build agent access (for pipeline lab)
- Terraform 1.6+ and AWS CLI (for AWS lab)

## Important
Infrastructure templates are learning baselines. Review IAM, networking, cost, security, state storage, and environment policies before applying to any AWS account. Never commit credentials or Terraform state.

## Author
**Rama Boya**  
GitHub: https://github.com/ramu-fsd  
LinkedIn: https://www.linkedin.com/in/ramuboya
