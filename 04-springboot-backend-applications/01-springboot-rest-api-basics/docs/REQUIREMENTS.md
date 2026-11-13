# Requirements – Spring Boot REST API Basics

## Goal
Demonstrate rest controllers, dtos, http semantics, configuration and error responses in a standalone Spring Boot REST application.

## Functional requirements
- Expose versioned REST endpoints under `/api/v1`.
- Keep HTTP concerns in controllers and business rules in services.
- Validate incoming request data where applicable.
- Return meaningful HTTP status codes and error payloads.
- Persist data with H2 for database-backed projects.

## Non-functional requirements
- Java 21 and Maven build.
- Layered package structure.
- Automated test coverage for core behavior.
- Externalized runtime configuration.
- No secrets or real customer/financial data.
