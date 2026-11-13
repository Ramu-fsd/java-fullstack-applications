# 04 – Spring Boot Backend Applications

Backend-focused Java 21 and Spring Boot portfolio projects.

## Projects
01. [REST API Basics](./01-springboot-rest-api-basics/README.md) – REST controllers, DTOs, Bean Validation, exception handling and OpenAPI
02. [JPA and Hibernate](./02-springboot-jpa-hibernate/README.md) – JPA entities, relationships, repositories, pagination, auditing and transaction boundaries
03. [Security and JWT](./03-springboot-security-jwt/README.md) – Spring Security resource server, JWT validation, roles and method-level authorization
04. [Redis Caching](./04-springboot-caching-redis/README.md) – Cache-aside, TTL, cache invalidation and Redis-backed caching
05. [Kafka Event Driven](./05-springboot-kafka-event-driven/README.md) – Kafka producer/consumer, event contracts, retry topics, DLT and idempotent consumption
06. [Resilience and Observability](./06-springboot-resilience-observability/README.md) – Resilience4j circuit breaker/retry, Actuator, Micrometer and health indicators
07. [Microservices Platform](./07-springboot-microservices-platform/README.md) – Service boundaries, OpenFeign, API Gateway patterns and externalized configuration
08. [Testing and Quality](./08-springboot-testing-quality/README.md) – JUnit 5, Mockito, MockMvc, repository tests and Testcontainers patterns

## Common standards
- Java 21 and Spring Boot 3.5.x
- Maven build
- Layered design with explicit API/domain/infrastructure responsibilities
- Externalized configuration; no committed secrets
- Unit, integration, contract and security tests
- Operational readiness: health, metrics, logs, traces and runbooks

## Portfolio author
- **Rama Boya**
- GitHub: https://github.com/ramu-fsd
- LinkedIn: https://www.linkedin.com/in/ramuboya

> These are learning and portfolio baselines. Review dependency compatibility and run `mvn clean verify` in each project before publishing. Starter tests are placeholders unless a project explicitly adds focused tests.
