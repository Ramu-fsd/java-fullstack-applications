# NFR and security

- Validate all command inputs at the API boundary.
- Keep state-transition rules in the domain/service layer, not only in the UI.
- Add optimistic locking (`@Version`) before allowing concurrent operational updates.
- Add authorization by role (order viewer, operator, supervisor).
- Publish lifecycle events through a transactional outbox if downstream inventory, shipping, or notification systems are introduced.
- Add pagination, filtering, and sort allowlists for large order volumes.
