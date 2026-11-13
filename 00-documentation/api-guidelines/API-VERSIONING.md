# API Versioning and Evolution

**Author:** Rama Boya | [GitHub](https://github.com/ramu-fsd) | [LinkedIn](https://www.linkedin.com/in/ramuboya)

## Default approach

For portfolio REST APIs, use an explicit major version in the path when independently versioned public contracts are required:

```text
/api/v1/accounts
```

Do not create a new version for every additive field or internal refactoring.

## Compatibility rules

Generally backward-compatible:
- Add an optional response field.
- Add a new endpoint.
- Add an optional request field with a safe default.
- Add a new enum value only if clients are designed to tolerate unknown values.

Potentially breaking:
- Rename/remove a field or endpoint.
- Change field type or meaning.
- Make an optional field required.
- Change validation or authorization semantics.
- Remove or reinterpret an enum value.

## Deprecation process

1. Identify affected consumers.
2. Publish migration guidance and target dates.
3. Support old and new contracts during the agreed migration window.
4. Measure old-version usage where possible.
5. Communicate before retirement.
6. Remove only after the deprecation policy is satisfied.

## Contract governance

Maintain OpenAPI specifications, examples and automated compatibility checks. For event-driven APIs, apply equivalent schema compatibility rules and consumer coordination.
