# Full Stack Applications – Enterprise Development Portfolio

A structured collection of frontend, backend, full-stack, security, testing, deployment and solution-architecture projects built with modern enterprise technologies.

This repository demonstrates practical engineering capabilities across **React, Angular, Java 21, Spring Boot, microservices, cloud-native deployment, application security, quality engineering and enterprise architecture**.

## About

- **Author:** Rama Boya
- **GitHub:** [ramu-fsd](https://github.com/ramu-fsd)
- **LinkedIn:** [Rama Boya](https://www.linkedin.com/in/ramuboya)

## Technology landscape

| Area | Technologies |
|---|---|
| Languages | Java 21, TypeScript, JavaScript |
| Frontend | React, Angular, HTML5, CSS3 |
| Backend | Spring Framework, Spring Boot, Spring MVC, Spring Data JPA |
| API and security | REST, OpenAPI, Spring Security, OAuth2, JWT, RBAC, mTLS |
| Data | PostgreSQL, H2, Redis, relational data modelling |
| Messaging | Apache Kafka, event-driven architecture |
| Testing | JUnit 5, Mockito, MockMvc, Testcontainers, Vitest, React Testing Library, Jasmine, Karma, Playwright, k6 |
| Containers and orchestration | Docker, Kubernetes, OpenShift |
| Cloud and infrastructure | AWS, Terraform, S3, networking and infrastructure automation |
| CI/CD and operations | Jenkins, Maven, npm, Actuator, Micrometer, observability |
| Architecture | Microservices, CQRS, Saga, Outbox, NFRs, ADRs, HLD and LLD |
| GenAI | RAG, Spring AI, Amazon Bedrock, pgvector – architecture case study |

## Repository map

| Folder | Focus | Contents |
|---|---|---|
| [`00-documentation`](./00-documentation/) | Engineering standards | API guidelines, architecture, NFRs, coding standards and templates |
| [`01-frontend-fundamentals`](./01-frontend-fundamentals/) | Frontend integration fundamentals | React and Angular examples, API integration, authentication and frontend guidance |
| [`02-react-applications`](./02-react-applications/) | React projects | Six React + TypeScript applications |
| [`03-angular-applications`](./03-angular-applications/) | Angular projects | Six Angular applications |
| [`04-springboot-backend-applications`](./04-springboot-backend-applications/) | Backend engineering | REST, JPA, security, Redis, Kafka, resilience, microservices and testing |
| [`05-react-springboot-fullstack`](./05-react-springboot-fullstack/) | React + Spring Boot | Employee, task and banking customer applications |
| [`06-angular-springboot-fullstack`](./06-angular-springboot-fullstack/) | Angular + Spring Boot | Employee, task and banking customer applications |
| [`07-enterprise-fullstack-projects`](./07-enterprise-fullstack-projects/) | Enterprise applications | Digital banking, order management and Customer 360 |
| [`08-fullstack-security`](./08-fullstack-security/) | Application security | JWT/RBAC, web security, mTLS and certificate lifecycle |
| [`09-testing-quality`](./09-testing-quality/) | Quality engineering | Backend/frontend tests, API contracts, E2E and performance testing |
| [`10-deployment-integration`](./10-deployment-integration/) | DevOps and deployment | Docker, Kubernetes/OpenShift, Jenkins, Terraform and API gateway |
| [`11-architecture-case-studies`](./11-architecture-case-studies/) | Solution architecture | Banking, payments, Customer 360, e-commerce, GenAI RAG and API platform |

## Suggested navigation

### If you are exploring frontend development
1. Start with [Frontend Fundamentals](./01-frontend-fundamentals/).
2. Explore [React Applications](./02-react-applications/).
3. Explore [Angular Applications](./03-angular-applications/).

### If you are exploring Java backend development
1. Review [Documentation and Engineering Standards](./00-documentation/).
2. Explore [Spring Boot Backend Applications](./04-springboot-backend-applications/).
3. Continue with [React + Spring Boot](./05-react-springboot-fullstack/) or [Angular + Spring Boot](./06-angular-springboot-fullstack/).

### If you are exploring enterprise engineering
1. Review [Enterprise Full Stack Projects](./07-enterprise-fullstack-projects/).
2. Study [Full Stack Security](./08-fullstack-security/).
3. Review [Testing and Quality](./09-testing-quality/).
4. Explore [Deployment and Integration](./10-deployment-integration/).
5. Finish with [Architecture Case Studies](./11-architecture-case-studies/).

## Architecture and engineering practices

The repository emphasizes:
- Clear separation of presentation, API, application, domain and infrastructure responsibilities.
- REST API contracts, validation and consistent error handling.
- Authentication, authorization, secure transport and secret management.
- Persistence, transaction boundaries, caching and event-driven integration.
- Resilience, observability, test automation and operational readiness.
- Containerization, CI/CD and infrastructure as code.
- Architecture decision records, NFRs, HLDs, LLDs and threat modelling.

## Running projects

Each application has its own README with prerequisites and local setup instructions. Check the individual project documentation before running it.

Typical prerequisites include:
- JDK 21 and Maven 3.9+
- Node.js LTS and npm
- Docker Desktop for projects using containers or supporting infrastructure
- Access to local or configured services such as PostgreSQL, Redis, Kafka or Keycloak where required

Do not assume every project runs without external dependencies. Some projects are reference designs, learning labs or architecture case studies rather than complete production systems.

## Data and security disclaimer

- Use synthetic/demo data only.
- Do not commit credentials, tokens, private keys, certificates or environment-specific secrets.
- Configure sensitive values through environment variables or an approved secrets manager.
- Architecture targets and sample configurations are illustrative; validate them against actual business, security and workload requirements before production use.

## Learning and contribution

See [PORTFOLIO-ROADMAP.md](./PORTFOLIO-ROADMAP.md) for a suggested learning sequence and [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution conventions.

## License

This repository is licensed under the [MIT License](./LICENSE), unless a project-specific notice states otherwise.
