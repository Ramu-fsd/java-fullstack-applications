# Angular API Integration Examples

**Author:** Rama Boya

These standalone examples are designed to be copied into an Angular CLI workspace. They demonstrate a typed API service, functional HTTP interceptor, loading/error-aware component, reactive form and server-side pagination.

## Workspace requirements

Use a current supported Angular CLI workspace with standalone APIs and provide `HttpClient` using `provideHttpClient(withInterceptors([...]))`.

Add the example files under `src/app/` and configure the API URL in your environment/runtime configuration. The snippets use `environment.apiBaseUrl`; define that property in your workspace's environment files.

## Files

- `examples/app.config.example.ts`: provider registration
- `examples/auth-token.service.ts`: replaceable token-provider seam
- `examples/auth.interceptor.ts`: functional interceptor
- `examples/employee.models.ts`: API contracts
- `examples/employee-api.service.ts`: typed API service
- `examples/employee-list.component.ts`: loading, error, empty and paging UI
- `examples/employee-form.component.ts`: reactive form validation and submit handling

The token provider returns `null` by default. Connect a real OIDC/session implementation before calling protected APIs. Do not store client secrets in browser code.
