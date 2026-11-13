# Terraform state and security

- Use remote state in a dedicated encrypted S3 bucket with versioning and state locking supported by your Terraform version/backend configuration.
- Restrict state access; state can contain sensitive values even when marked sensitive in outputs.
- Use IAM roles/SSO rather than static access keys.
- Separate dev/qa/prod state and permissions.
- Review plan output and require peer approval.
- Pin provider versions and commit the dependency lock file after `terraform init`.
- Use policy-as-code and drift detection for shared environments.
