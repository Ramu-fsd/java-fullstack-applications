# Web Application Security Lab

A practical review and exercise pack for browser-to-API security.

## Topics
- CORS: exact origins, methods, headers, credentials, preflight
- CSRF: when cookie-based authentication needs CSRF defenses
- XSS: output encoding, sanitization boundaries, CSP
- Clickjacking: `frame-ancestors` and `X-Frame-Options`
- Content types: `X-Content-Type-Options: nosniff`
- Referrer policy and Permissions Policy
- Secure cookies: `Secure`, `HttpOnly`, `SameSite`, narrow domain/path
- Input validation, mass assignment, error disclosure
- Dependency and supply-chain controls

## Lab exercises
1. Configure an allowlist CORS policy and verify preflight.
2. Demonstrate why wildcard origins cannot be combined with credentialed requests.
3. Compare bearer-token headers with cookie-based authentication.
4. Add a CSP and test blocked inline script behavior.
5. Verify security headers with browser devtools or curl.
6. Add negative tests for invalid input and authorization bypass attempts.
