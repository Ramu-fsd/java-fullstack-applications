# Jenkins CI/CD pipeline lab

The Jenkinsfile demonstrates checkout, backend verification, frontend build, container build, registry push, and gated deployment.

## Required Jenkins configuration
- Agent with Java 21, Maven, Node.js 20, npm, Docker, kubectl.
- Credentials ID `container-registry` with registry username/password.
- Kubernetes agent identity restricted to the target namespace.
- Registry and image names updated to your organization.
- Jenkins branch source configured so `BRANCH_NAME` is available.

## Important improvements before production
- Use workload identity or short-lived credentials where supported.
- Add lint, SAST, SCA, secret scan, SBOM, image scan, signing, and provenance.
- Promote the same immutable digest between environments.
- Add manual approval for production and rollback strategy.
- Avoid broad cluster-admin credentials for deployment.
