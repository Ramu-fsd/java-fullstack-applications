# Requirements – Employee Management Portal

## Objective
Deliver an Angular standalone frontend integrated with a Java 21 Spring Boot REST API.

## Functional scope
- Angular UI uses typed models and an injectable API service.
- Expose versioned REST endpoints: POST /api/v1/employees; GET /api/v1/employees; DELETE /api/v1/employees/{id}.
- Display data and basic loading/error/empty states.
- Validate input on the backend and apply business rules in services.
- Persist local demo data in H2 where applicable.

## Non-functional scope
- TypeScript strict mode and Java 21.
- Standalone Angular bootstrap and HttpClient.
- Layered backend structure and DTO-based API contracts.
- Development CORS allow-list.
- Automated Spring application context test.
