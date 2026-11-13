# Contributing

Thank you for taking an interest in this portfolio.

## General guidelines
- Keep examples focused, readable and reproducible.
- Follow the conventions documented in `00-documentation/`.
- Prefer Java 21 for Java projects and TypeScript for frontend examples.
- Keep frontend and backend responsibilities clearly separated.
- Use synthetic data; never add production or personal data.
- Never commit credentials, tokens, private keys or environment-specific secrets.

## Documentation
When changing behavior, update the relevant:
- README and local setup instructions
- API contract or OpenAPI specification
- Architecture diagrams and decision records
- NFR, security and testing documentation

## Quality
Before proposing a change:
- Run the relevant Maven or npm checks.
- Add or update tests for behavior and failure cases.
- Verify that documented commands and configuration match the project.
- Describe any external services required to reproduce the change.

## Scope
Keep each project independently understandable. Avoid adding unrelated dependencies or coupling projects unnecessarily.
