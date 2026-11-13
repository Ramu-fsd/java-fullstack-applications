# API contract testing

This lab treats the API schema as a versioned consumer/provider agreement.

## Files
- `openapi/employee-api.yaml` – sample OpenAPI 3.0 contract.
- `docs/CONTRACT-TESTING-GUIDE.md` – consumer/provider test strategy.
- `docs/COMPATIBILITY-CHECKLIST.md` – backward compatibility review.
- `examples/contract-assertions.md` – example assertions.

## Suggested tooling
- OpenAPI validation: Redocly CLI or Spectral
- Consumer-driven contracts: Pact
- Provider verification: Pact JVM
- API integration tests: REST Assured or MockMvc
