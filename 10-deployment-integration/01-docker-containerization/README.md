# Docker containerization lab

## Expected source layout
Place a Spring Boot Maven application under `backend/` and a Vite frontend under `frontend/`. The Dockerfiles are reusable templates and expect a Maven `pom.xml` and npm lockfile respectively.

## Build and run
```bash
docker compose build
docker compose up -d
docker compose ps
```
- Frontend: `http://localhost:8088`
- Backend: `http://localhost:8080`

Stop:
```bash
docker compose down
```

## Production considerations
- Pin base image digests and scan images.
- Use a non-root user and read-only filesystem where practical.
- Add SBOM generation and image signing.
- Keep secrets out of build args and image layers.
- Separate build and runtime images; deploy immutable tags.
