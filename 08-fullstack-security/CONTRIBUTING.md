# Contributing

- Never commit real credentials, private keys, access tokens, or customer data.
- Keep authorization checks on the server; frontend visibility is not authorization.
- Prefer least-privilege scopes and roles.
- Add negative tests for unauthenticated and unauthorized requests.
- Document trust boundaries, token claims, certificate ownership, and rotation procedures.
- Keep security headers and CORS origins environment-specific.
