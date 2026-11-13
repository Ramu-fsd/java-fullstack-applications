# CORS and CSRF

## CORS
CORS is a browser-enforced cross-origin access policy; it is not API authentication. Configure explicit trusted origins, methods, and headers. Avoid reflecting arbitrary `Origin` values.

## CSRF
CSRF is relevant when browsers automatically attach ambient credentials, especially cookies. Use framework CSRF protection with cookie/session authentication and appropriate SameSite settings. A stateless API that accepts bearer tokens explicitly in the Authorization header has a different CSRF threat profile, but XSS can still steal or use tokens depending on storage and architecture.

## Decision guide
- Session cookie: CSRF token protection, Secure, HttpOnly, SameSite, session rotation.
- Access token in Authorization header: protect token storage and XSS surface; do not assume CORS protects the API.
- Never store long-lived secrets in localStorage or ship client secrets to browser applications.
