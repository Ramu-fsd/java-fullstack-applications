# Contributing

1. Keep frontend and backend concerns separated.
2. Add request/response DTOs rather than exposing persistence entities.
3. Validate all incoming requests.
4. Add tests for business rules and failure paths.
5. Update the API contract and architecture notes when endpoints or flows change.
6. Never commit credentials, tokens, production data, or environment-specific secrets.
7. Keep sample data synthetic and non-identifying.
