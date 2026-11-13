# ADR-001: Enforce lifecycle transitions in service layer

- Status: Accepted
- Context: Order status changes have business constraints and may be invoked by multiple clients.
- Decision: Validate transitions in the backend service; the UI only improves discoverability.
- Consequences: Consistent invariants across clients; state machine may later move to a dedicated domain component.
