# HLD and LLD Documentation Guidelines

**Author:** Rama Boya | [GitHub](https://github.com/ramu-fsd) | [LinkedIn](https://www.linkedin.com/in/ramuboya)

## High-Level Design (HLD)

HLD communicates the system's major building blocks and how they collaborate.

Include:
1. Problem statement, scope and out-of-scope items
2. Actors and external systems
3. Functional overview and critical user journeys
4. Architecture style and rationale
5. Context/container/deployment diagrams
6. Component responsibilities and interfaces
7. Data stores, ownership and data flows
8. Security and trust boundaries
9. Availability, scalability, performance and resilience approach
10. Deployment, observability, backup and recovery
11. Risks, assumptions and open questions

## Low-Level Design (LLD)

LLD explains how a component or use case is implemented.

Include:
1. Module/package structure
2. Class/component responsibilities
3. API endpoints, request/response contracts and validation
4. Sequence diagrams for critical flows
5. Domain model and database tables/relationships
6. Transaction boundaries and concurrency controls
7. Error handling and retry/idempotency behavior
8. Security enforcement points
9. Configuration and dependency details
10. Unit/integration test scenarios

## Quality bar

- Every diagram must have a title and legend when needed.
- Use consistent component names across HLD, LLD, README and code.
- Label synchronous calls, asynchronous events and persistence operations distinctly.
- Mark external dependencies and trust boundaries.
- State assumptions; do not present proposed architecture as implemented fact.
- Link to relevant ADRs and API documentation.
