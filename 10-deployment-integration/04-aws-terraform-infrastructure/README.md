# AWS Terraform infrastructure lab

This baseline provisions a VPC, public/private subnets, an internet gateway and public route table, a sample web security group, and a private S3 bucket with versioning and encryption.

## Run
```bash
terraform init
terraform fmt -recursive
terraform validate
terraform plan -out=tfplan
terraform apply tfplan
```
Review estimated costs and account policies before applying. Destroy only resources created for this lab:
```bash
terraform destroy
```

## Important gaps
- Private subnets have no NAT gateway or egress route.
- No ALB, CloudFront, Route 53, WAF, or compute cluster is provisioned.
- S3 bucket is private; CloudFront OAC and distribution are a follow-up exercise.
- Security group ingress is intentionally a placeholder and should be restricted.
- Configure remote state with encryption, versioning, locking, and least-privilege access before team use.
