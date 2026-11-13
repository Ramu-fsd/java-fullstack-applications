# Environment Configuration

## React with Vite

Vite exposes variables prefixed with `VITE_` to browser code. These values are public and must never contain secrets.

Example local `.env`:

```dotenv
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

Commit `.env.example`, not `.env`.

## Angular

Use Angular environment file replacement or runtime configuration according to the workspace/deployment model. Values bundled into the browser are public. Runtime configuration is useful when the same built artifact is promoted across environments.

## Backend coordination

Document:
- API base URL
- OIDC issuer/client configuration (public client values only)
- Feature flags that are safe to expose
- Allowed origins configured by the backend
- API timeout expectations

Never put database passwords, private keys, client secrets or server credentials in frontend configuration.
