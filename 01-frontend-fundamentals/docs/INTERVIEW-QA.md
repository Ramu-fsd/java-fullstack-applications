# Frontend Integration – Interview Questions and Answers

## 1. Why create an API service layer?

It separates HTTP concerns from presentation, centralizes configuration and error handling, improves reuse and makes tests easier.

## 2. What is an HTTP interceptor?

An interceptor is a cross-cutting request/response hook. Angular interceptors can attach correlation or authorization headers and normalize errors. React typically uses a shared API client/wrapper for equivalent behavior.

## 3. Is frontend validation sufficient?

No. It improves user experience, but all validation and business rules must be enforced by the backend because clients are untrusted.

## 4. How should a browser application store access tokens?

There is no universal safe storage choice. Prefer a standards-based OIDC flow with PKCE and evaluate in-memory tokens or Secure, HttpOnly, SameSite cookies with CSRF defenses. Avoid treating localStorage as a secure vault.

## 5. Why use server-side pagination?

It limits data transfer and memory use, reduces browser rendering work and allows the backend/database to retrieve only the requested slice.

## 6. How do you prevent stale search responses?

Debounce user input where appropriate and cancel obsolete requests using AbortController, RxJS switchMap or equivalent request cancellation.

## 7. What is the difference between 401 and 403?

401 means valid authentication is missing or not established. 403 means the caller is authenticated but is not permitted to perform the operation.

## 8. Should every failed request be retried?

No. Retry transient failures selectively with bounded attempts and backoff. Do not automatically retry validation or authorization failures. Non-idempotent operations require idempotency protection.

## 9. What is CORS?

CORS is a browser-enforced mechanism that controls whether frontend code from one origin may access responses from another origin. It is not authentication or authorization.

## 10. How do you secure a frontend route?

Use route guards for navigation experience, but enforce access control on the backend for every protected resource and operation.
