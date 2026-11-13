# Technology Stack and Version Policy

**Author:** Rama Boya | [GitHub](https://github.com/ramu-fsd) | [LinkedIn](https://www.linkedin.com/in/ramuboya)

## Portfolio baseline

| Layer | Preferred technology | Notes |
|---|---|---|
| Language | Java 21 | Primary backend language |
| Backend | Spring Boot | Pin a compatible release per project |
| API | REST / OpenAPI | Event-driven integration where justified |
| Persistence | Spring Data JPA / JDBC | Choose based on query and transaction needs |
| Database | PostgreSQL | Default relational database |
| Cache | Redis | Add only for a measurable use case |
| Messaging | Kafka | Use for asynchronous/event-driven workflows |
| Frontend | React + TypeScript | Modern component-based UI |
| Frontend | Angular + TypeScript | Enterprise SPA examples |
| Build | Maven Wrapper / npm | Reproducible builds |
| Backend tests | JUnit 5, Mockito, Testcontainers | Unit and integration coverage |
| Frontend tests | Vitest/Jest, Testing Library | Match the selected framework tooling |
| E2E | Playwright or Cypress | Browser workflow tests |
| Packaging | Docker, Docker Compose | Local reproducible environment |

## Version policy

1. Declare exact versions in build files and lockfiles.
2. Confirm compatibility between Java, Spring Boot, plugins and libraries.
3. Prefer supported stable releases; avoid snapshots for baseline portfolio projects.
4. Upgrade deliberately and record material changes.
5. Do not copy version numbers from an old project without checking current compatibility.
6. Document any intentional use of an older version for compatibility or learning.

## Technology selection

Choose the least complex technology that meets the requirements. For example:
- Use PostgreSQL for transactional relational data.
- Add Redis only when caching, ephemeral state or a suitable data structure is required.
- Add Kafka when asynchronous decoupling, replay or event distribution is needed.
- Do not split a small application into microservices solely to demonstrate microservices.
