# Full-Stack Applications – Documentation & Engineering Standards

**Author:** Rama Boya  
**GitHub:** https://github.com/ramu-fsd  
**LinkedIn:** https://www.linkedin.com/in/ramuboya

## Purpose

This directory defines the shared engineering standards, architecture practices, API conventions and reusable documentation templates for the `06-fullstack-applications` portfolio.

The repository demonstrates end-to-end application engineering with Java 21, Spring Boot, React, Angular, relational databases, messaging, security, testing and containerized deployment.

## Contents

| Directory | Purpose |
|---|---|
| `standards/` | Coding, Git, project structure, setup and technology standards |
| `architecture/` | Architecture, HLD/LLD, ADR and NFR guidance |
| `api-guidelines/` | REST API, error handling and versioning conventions |
| `templates/` | Reusable project and architecture document templates |

## Portfolio principles

1. Build working applications, not isolated code snippets.
2. Keep business logic, presentation and infrastructure concerns separated.
3. Document important design decisions and trade-offs.
4. Treat security, observability, reliability and accessibility as design requirements.
5. Include automated tests and reproducible local setup instructions.
6. Prefer simple, maintainable solutions; introduce distributed-system complexity only when justified.
7. Never commit secrets, credentials, private keys, production data or personal information.

## Technology baseline

- Backend: Java 21, Spring Boot, Spring Security, Spring Data JPA
- Frontend: React + TypeScript and Angular + TypeScript
- Data: PostgreSQL as the default relational database; other stores when a use case justifies them
- Integration: REST first; Kafka for event-driven use cases
- Quality: JUnit 5, Mockito, Testcontainers, frontend unit tests and browser-based end-to-end tests
- Delivery: Maven, Docker and Docker Compose; CI/CD examples where appropriate

Exact framework and tool versions are declared in each project and tested together. Do not assume every project uses the same Spring Boot or frontend framework version.

## How to use these standards

- Read `standards/DEVELOPMENT-SETUP.md` before running a project.
- Follow `standards/PROJECT-STRUCTURE.md` when creating a new application.
- Apply `architecture/` guidance for projects with meaningful design decisions or multiple components.
- Use `api-guidelines/` for all HTTP APIs.
- Copy the relevant files from `templates/` into each project and tailor them; do not leave template placeholders in completed documentation.

## Project completion checklist

- [ ] Clear business problem, scope and assumptions
- [ ] Setup and run instructions verified from a clean checkout
- [ ] Configuration externalized; no secrets committed
- [ ] Input validation and consistent error responses
- [ ] Authentication and authorization considered
- [ ] Unit and integration tests included
- [ ] Database schema and migration strategy documented
- [ ] HLD/LLD and Mermaid diagrams included where useful
- [ ] Draw.io source included for key architecture diagrams
- [ ] Docker/deployment instructions included where applicable
- [ ] Known limitations and future improvements documented
- [ ] Interview discussion points included

---
**Maintainer:** Rama Boya
