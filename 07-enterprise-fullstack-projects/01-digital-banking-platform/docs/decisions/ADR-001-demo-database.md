# ADR-001: H2 for local portfolio execution

- Status: Accepted
- Context: The sample should run without requiring a separately installed database.
- Decision: Use H2 in-memory storage for local demonstration.
- Consequences: Fast setup and repeatable demos; data is ephemeral and H2 is not a production database choice.
