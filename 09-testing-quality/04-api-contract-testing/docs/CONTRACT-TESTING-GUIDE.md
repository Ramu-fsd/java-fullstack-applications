# Contract testing guide

1. Define request, response, status, headers, and error schema in OpenAPI.
2. Version the contract alongside the provider implementation.
3. Have consumers record only the interactions they actually depend on.
4. Verify provider behavior against consumer expectations in CI.
5. Detect breaking changes before deployment.
6. Publish compatibility results and contract versions.

Contract tests complement—not replace—unit, integration, and end-to-end tests.
