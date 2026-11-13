# Security Policy

## Scope

This repository contains educational full-stack application examples using frontend technologies, Java/Spring Boot backends, APIs, security patterns, testing, and deployment practices.

The projects are learning examples. Review and adapt them before using them in production. Do not use real customer data or production credentials in demonstrations.

## Reporting a security issue

Please do not publish credentials, exploitable details, personal information, or confidential configuration in a public issue.

For a suspected security issue in this repository, contact the maintainer through the contact details available on the maintainer's GitHub profile. Include the affected project or file, a concise description, safe reproduction steps, and potential impact.

## Secure development guidelines

- Never commit passwords, API keys, access tokens, private keys, certificates, or production secrets.
- Keep local environment files out of Git; provide placeholder examples where configuration documentation is needed.
- Validate authentication and authorization on backend APIs; do not rely only on frontend route guards or UI controls.
- Validate and sanitize untrusted input on the server.
- Apply least-privilege access to application identities and infrastructure.
- Use HTTPS for deployed applications and secure service-to-service communication where required.
- Keep dependencies updated and review dependency and container vulnerabilities.
- Avoid logging passwords, tokens, payment details, or other sensitive information.
- Use synthetic data and fictional identifiers in sample applications.
- Review screenshots, logs, and sample configuration before publishing to ensure they contain no confidential information.

## Responsible use

Before adapting an example for production, perform appropriate threat modeling, security testing, privacy review, dependency review, and operational validation.
