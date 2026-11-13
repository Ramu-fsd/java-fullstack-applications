# Interview Q&A

1. **Why standalone components?** They make dependencies explicit and reduce the need for NgModules in modern Angular.
2. **What are signals?** Reactive state primitives. Updating a signal notifies consumers that depend on it.
3. **When use computed?** For memoized derived values such as filtered records or totals rather than duplicating state.
4. **Signals vs RxJS?** Signals suit synchronous UI state and derived values; RxJS suits async streams, cancellation and orchestration.
5. **How integrate Spring Boot?** Use HttpClient, typed injectable API services, interceptors and explicit loading/error states.
6. **How secure routes?** Guards improve navigation UX, but backend authorization remains mandatory.
7. **How improve performance?** Lazy-load routes, paginate or virtualize large lists, optimize bundle size and measure.
8. **How test?** Test pure logic, component behavior, service/API contracts and end-to-end journeys.
