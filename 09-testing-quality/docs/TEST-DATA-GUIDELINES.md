# Test data guidelines

- Use synthetic names, emails, identifiers, and transaction values.
- Keep fixtures small and intention-revealing.
- Create data per test or isolate tests with transactions where appropriate.
- Do not depend on test execution order.
- Avoid shared mutable environments for parallel E2E tests.
- Mask or synthesize production-like data; never copy PII into developer laptops or CI.
