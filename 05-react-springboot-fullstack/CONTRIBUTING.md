# Contributing
- Use Java 21 and TypeScript strict mode.
- Keep React API calls in `src/api`.
- Keep business rules in backend services/domain models.
- Validate external requests and return suitable HTTP statuses.
- Add tests for successful and failure paths.
- Never commit secrets or real customer/financial data.
- Run `mvn clean test` and `npm run build` before changes are considered complete.
