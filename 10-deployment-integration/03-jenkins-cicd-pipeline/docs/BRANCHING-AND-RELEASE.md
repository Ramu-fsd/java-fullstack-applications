# Branching and release guidance

- Pull requests run tests and quality/security checks without production credentials.
- Main branch produces immutable versioned artifacts.
- Environment promotion should reference the same image digest, not rebuild from source.
- Keep deployment configuration external to the application image.
- Use release tags and change records for traceability.
- Production deployment requires approval, health verification, and a rollback path.
