# Web security interview questions

1. Is CORS a security mechanism for server-to-server requests? No; it is a browser-enforced policy.
2. When is CSRF protection required? When browser-managed credentials are automatically attached to requests, particularly cookies.
3. How does CSP mitigate XSS? It restricts the sources and execution contexts from which browser content and scripts may load/run.
4. Why is HttpOnly useful? It prevents JavaScript from directly reading a cookie, though it does not eliminate XSS or CSRF.
5. Why use SameSite? It limits cross-site cookie sending, reducing some CSRF exposure; it is not a complete CSRF strategy.
6. Why should error messages avoid stack traces? They can disclose internals useful for exploitation.
