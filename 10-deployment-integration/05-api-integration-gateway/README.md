# API gateway and integration lab

This small local lab demonstrates path-based reverse proxy routing from an Nginx edge to an upstream API.

## Run
```bash
docker compose up -d
```
Test:
- `http://localhost:8090/health` – gateway health
- `http://localhost:8090/api/` – proxied upstream response

Stop:
```bash
docker compose down
```

This is a routing demonstration, not a full API gateway. Add authentication, rate limiting, request validation, TLS, observability, and policy enforcement using the gateway product selected by your organization.
