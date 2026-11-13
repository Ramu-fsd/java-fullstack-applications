# Backward compatibility checklist

- [ ] Existing fields are not removed or renamed without a migration plan.
- [ ] Required request fields are not added to existing operations without compatibility analysis.
- [ ] Enum expansions are evaluated against consumers that assume a closed set.
- [ ] Response types and nullability remain compatible.
- [ ] Error status codes and error schema remain stable.
- [ ] Pagination defaults and sort semantics remain stable.
- [ ] Authentication scopes and authorization behavior are reviewed.
- [ ] Deprecation period and consumer migration path are documented.
