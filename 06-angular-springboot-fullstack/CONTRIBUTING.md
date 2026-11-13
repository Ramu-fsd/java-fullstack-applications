# Contributing

- Use Angular standalone APIs and TypeScript strict mode.
- Keep HTTP calls inside injectable Angular services.
- Keep backend business rules in services/domain objects.
- Use DTOs for API boundaries; do not expose JPA entities directly.
- Validate input at the API boundary and enforce domain invariants in services.
- Never commit secrets or real customer/financial data.
- Run `npm run build` and `mvn clean test` before considering a change complete.
