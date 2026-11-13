# Architecture Guidelines

**Author:** Rama Boya | [GitHub](https://github.com/ramu-fsd) | [LinkedIn](https://www.linkedin.com/in/ramuboya)

## Architecture objectives

Design for business outcomes and measurable quality attributes: correctness, security, availability, performance, scalability, maintainability, operability and cost.

## Recommended design process

1. Define the business problem, users and system boundary.
2. Capture functional requirements, constraints and assumptions.
3. Identify critical quality attributes and measurable NFRs.
4. Model the system context, external actors and dependencies.
5. Select an architecture style and explain why it fits.
6. Define component responsibilities, data ownership and integration contracts.
7. Analyze failure modes, security boundaries and operational needs.
8. Record significant trade-offs as ADRs.
9. Validate the design with a proof of concept or workload test where uncertainty is high.

## Architecture views

Use views that answer stakeholder questions:
- Context: who/what interacts with the system?
- Container/component: what deployable units and logical components exist?
- Runtime/sequence: how does a critical flow execute?
- Deployment: where do components run and what are the trust/network boundaries?
- Data: who owns data and how does it move?

## Design principles

- High cohesion and low coupling
- Explicit module and service ownership
- Clear API and event contracts
- Defense in depth and least privilege
- Stateless application instances where practical
- Idempotent handling for retryable operations
- Timeouts, bounded retries and circuit breaking where appropriate
- Observability by design: logs, metrics and traces
- Backward-compatible evolution where feasible
- Data consistency and recovery strategy made explicit

## Architecture trade-offs

For each major decision, discuss alternatives and consequences. Examples include modular monolith vs microservices, synchronous REST vs asynchronous messaging, strong vs eventual consistency, cache-aside vs no cache, and managed service vs self-hosted infrastructure.

## Diagrams

Keep Mermaid source (`.mmd`) in Git for reviewable diagrams. Include editable Draw.io (`.drawio`) source for key HLD/deployment diagrams. Diagrams must have meaningful names, labels, trust boundaries and data-flow direction. Update them when implementation changes materially.
