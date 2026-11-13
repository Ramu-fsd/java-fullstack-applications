# JPA and Hibernate

**Focus:** JPA entities, relationships, repositories, pagination, auditing and transaction boundaries

## Technology
- Java 21
- Spring Boot 3.5.6
- Maven
- Spring ecosystem dependencies listed in `pom.xml`

## Run locally
Prerequisites: JDK 21 and Maven 3.9+.

```bash
mvn clean test
mvn spring-boot:run
```

Base URL: `http://localhost:8080`

## Included baseline
- Runnable Spring Boot application entry point
- Project-specific starter endpoint/configuration
- Maven dependency setup
- Starter test location

## Extend this project
1. Add domain-specific request/response DTOs and validation.
2. Add centralized error responses and correlation IDs.
3. Add focused unit, slice and integration tests.
4. Add OpenAPI/contract documentation and security tests.
5. Add Docker/CI configuration when the application behavior is complete.

## Important implementation notes
- Configure credentials and secrets through environment variables or a secret manager; never commit secrets.
- Use explicit timeouts, bounded retries and idempotency for remote operations.
- Replace in-memory/demo behavior with durable storage before treating it as production-ready.
- Add authorization checks for every sensitive operation.

## Author
- **Rama Boya**
- GitHub: https://github.com/ramu-fsd
- LinkedIn: https://www.linkedin.com/in/ramuboya
