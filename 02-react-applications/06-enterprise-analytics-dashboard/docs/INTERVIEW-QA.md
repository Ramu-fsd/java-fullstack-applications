# Interview Preparation – Enterprise Analytics Dashboard

1. **Why React with TypeScript?** React provides composable UI primitives; TypeScript makes component contracts and domain data explicit.
2. **How would you integrate a Spring Boot API?** Add a typed API client, centralize base URL and headers, normalize errors, handle cancellation, and keep components independent of transport details.
3. **How would you manage server state?** Use a query/cache library for fetching, caching, retries and invalidation; avoid duplicating server state in a global client store.
4. **How would you secure the application?** Enforce authorization on the server, use secure session/token patterns, protect against XSS, validate inputs server-side and avoid storing secrets in the browser.
5. **How would you improve performance?** Measure first, split routes, lazy-load heavy features, stabilize expensive computations, virtualize large lists and optimize assets.
6. **How would you test it?** Unit-test pure logic, component-test user behavior, contract-test API boundaries and use browser-based E2E tests for critical journeys.
7. **What production concerns matter?** Accessibility, observability, error reporting, CSP/security headers, cache strategy, deployment rollback and compatibility.
8. **What is intentionally mocked here?** Data and persistence. The UI baseline is designed to make the frontend behavior demonstrable before backend integration.
