# Frontend Authentication Integration

## Production recommendation

For browser-based applications, use an established OpenID Connect provider and Authorization Code Flow with PKCE. Do not build a custom token protocol in the frontend.

The exact token-storage approach depends on the identity provider and threat model:
- In-memory access tokens reduce persistence after a page reload but require a refresh/session strategy.
- Secure, HttpOnly, SameSite cookies can reduce JavaScript access to session credentials, but require deliberate CSRF defenses and backend configuration.
- Avoid treating localStorage as a secure token vault; any successful XSS can read it.

## Conceptual flow

1. User navigates to a protected route.
2. Frontend initiates OIDC authorization with PKCE.
3. Identity provider authenticates the user.
4. Frontend receives the authorization response and establishes the application session according to the provider's supported pattern.
5. API requests carry the required access credential.
6. Spring Security validates the credential and enforces roles/scopes.
7. Logout clears the local session and invokes provider logout where supported.

## Important distinction

A route guard only controls frontend navigation. It does not secure the API. Every protected backend endpoint must enforce authorization independently.

## Example seam

The React example defines a `TokenProvider` interface. It intentionally returns `null` until connected to a real OIDC/session implementation. The Angular example uses an injectable token-provider service with the same principle.
