# Playwright E2E testing

## Run
```bash
npm install
npx playwright install chromium
npm run test:e2e
```

The Playwright config starts the Vite demo automatically on port 4173. Tests cover the successful and invalid support-request workflows.

## Good practices
Use role/label locators, isolate test data, avoid arbitrary sleeps, capture traces on failure, and keep E2E tests focused on critical user journeys.
