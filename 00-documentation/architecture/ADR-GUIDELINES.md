# Architecture Decision Record (ADR) Guidelines

**Author:** Rama Boya | [GitHub](https://github.com/ramu-fsd) | [LinkedIn](https://www.linkedin.com/in/ramuboya)

An ADR records one significant technical decision and the context in which it was made.

## When to create an ADR

Create one when a decision materially affects architecture, security, data, operations, cost or future change. Examples:
- Modular monolith vs microservices
- PostgreSQL vs a document database
- REST vs Kafka events for an integration
- JWT storage and refresh-token strategy
- Optimistic vs pessimistic locking
- Cache strategy and invalidation
- Deployment/runtime platform

## Lifecycle

Use these statuses:
- **Proposed** – under discussion
- **Accepted** – decision approved
- **Superseded** – replaced by a later ADR
- **Deprecated** – no longer recommended

ADRs are append-only records. When a decision changes, create a new ADR and link the earlier one rather than silently rewriting history.

## Writing guidance

State the context and constraints first. Compare realistic options, explain the selected option and consequences, and identify follow-up actions. Be honest about drawbacks and unresolved risks.
