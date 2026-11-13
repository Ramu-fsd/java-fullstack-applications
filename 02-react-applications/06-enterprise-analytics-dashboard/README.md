# Enterprise Analytics Dashboard

**Level:** Advanced  
**Domain:** Business Intelligence  
**Stack:** React 19, TypeScript, Vite 6

## Overview

An executive analytics workspace with KPI cards, trend visualization, segment performance and export-ready reporting concepts.

This baseline is a standalone frontend portfolio project. It runs with local synthetic data and does not require a backend, API key, or database.

## Features

- Responsive application shell with navigation.
- Typed local data model and reusable metric cards.
- Search across displayed records.
- Client-side pagination with empty-state handling.
- Accessible labels and status messages for key interactions.
- Clear separation between UI, data and styles.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

## Structure

```text
src/
├── App.tsx
├── data.ts
├── main.tsx
└── styles.css
architecture/
docs/
```

## Architecture decisions

- Feature-first growth path: keep domain-specific screens under `src/features/` as the project expands.
- API boundary: replace `src/data.ts` with typed API/repository modules rather than embedding `fetch` calls in components.
- State: local component state is sufficient for this baseline; introduce a query cache or global store only when cross-route needs justify it.
- Security: authentication and authorization must be enforced by the backend. Hiding a UI action is not an authorization control.

## Next implementation milestones

1. Add routing and route-level code splitting.
2. Add a typed API client, request cancellation and normalized error handling.
3. Add forms with schema validation and optimistic updates where appropriate.
4. Add Vitest and React Testing Library coverage.
5. Add Playwright end-to-end tests and CI quality gates.
