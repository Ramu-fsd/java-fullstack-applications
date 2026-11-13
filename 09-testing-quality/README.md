# 09 – Testing & Quality Engineering

A practical portfolio category covering backend, frontend, integration, contract, end-to-end, and performance testing for enterprise Java full-stack applications.

## Labs
1. `01-springboot-unit-integration-testing` – JUnit 5, Mockito, MockMvc, validation, service and controller tests.
2. `02-react-frontend-testing` – Vitest, React Testing Library, user-centric component tests, accessibility-oriented queries.
3. `03-angular-frontend-testing` – Angular TestBed, component/service tests, HttpTestingController.
4. `04-api-contract-testing` – OpenAPI contract, consumer/provider compatibility checklist, example contract tests and CI gates.
5. `05-playwright-e2e-testing` – browser-based end-to-end testing with Playwright and a small runnable demo app.
6. `06-performance-testing` – k6 load-test scripts, workload model, SLI/SLO interpretation, and performance test plan.

## Recommended order
Backend tests → React tests → Angular tests → API contract tests → Playwright E2E → performance testing.

## Prerequisites
- Java 21, Maven 3.9+
- Node.js 20+ and npm
- Docker (optional, for full integration-test environments)
- k6 for performance tests
- Playwright browsers (installed through the project npm command)

## Author
**Rama Boya**  
GitHub: https://github.com/ramu-fsd  
LinkedIn: https://www.linkedin.com/in/ramuboya

> Use synthetic data. Performance tests should target systems you own or are explicitly authorized to test.
