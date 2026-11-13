# React Applications – Learning and Delivery Roadmap

## Recommended sequence

1. **Enterprise Admin Dashboard** – component composition, typed models, KPI cards, search, filtering and pagination.
2. **Customer Management Portal** – customer-centric views, segmentation, status handling and case workflows.
3. **E-Commerce Storefront** – product discovery, category filtering, cart state and checkout-oriented UX.
4. **Banking Customer Dashboard** – account summaries, transaction presentation, privacy-aware UI and financial formatting.
5. **Trading Portfolio Dashboard** – portfolio positions, market metrics, risk indicators and clear non-live-data labeling.
6. **Enterprise Analytics Dashboard** – KPI storytelling, segment comparisons, trends and report-oriented layouts.

## Suggested enhancements after the baseline

- Replace local repositories with typed API clients.
- Add React Router for route-level navigation.
- Add React Hook Form and schema validation for complex forms.
- Add unit/component tests with Vitest and React Testing Library.
- Add accessibility checks and keyboard navigation.
- Add MSW for deterministic API mocking.
- Add authentication integration with a Spring Boot OAuth2/JWT backend.
- Add CI checks for lint, test and production build.

## Definition of done

- `npm run build` succeeds.
- Core interaction works without a backend.
- Loading, empty and error states are considered before API integration.
- Components have clear responsibilities and typed props.
- README and architecture notes explain trade-offs and next steps.
