# Contributing

- Keep environment-specific values outside source code.
- Never commit AWS credentials, kubeconfigs, private keys, or Terraform state.
- Pin production image versions; avoid `latest`.
- Set resource requests/limits and readiness/liveness/startup probes.
- Prefer immutable image tags and deploy the exact artifact tested in CI.
- Add rollback and operational notes for deployment changes.
- Run Terraform plan and peer review before apply.
