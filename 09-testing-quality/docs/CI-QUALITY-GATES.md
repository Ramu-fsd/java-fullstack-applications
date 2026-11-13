# CI quality gates

Recommended pipeline sequence:
1. Formatting and static analysis
2. Backend compile and unit tests
3. Frontend lint, type-check, and unit tests
4. Integration tests with isolated dependencies
5. OpenAPI lint and contract compatibility check
6. E2E smoke suite
7. Dependency, secret, and container scans
8. Coverage thresholds on changed code or critical modules
9. Publish test reports and immutable build artifacts

Avoid using coverage percentage as the only quality metric. Review assertion quality, branch coverage for critical rules, test stability, escaped defects, and runtime cost.
