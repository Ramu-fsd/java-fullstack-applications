# 01 – Frontend Fundamentals

**Author:** Rama Boya  
**GitHub:** https://github.com/ramu-fsd  
**LinkedIn:** https://www.linkedin.com/in/ramuboya

## Objective

A practical reference category for integrating React and Angular frontends with Spring Boot REST APIs. The examples focus on frontend-to-backend integration patterns rather than visual design.

## What is covered

- REST API client/service layers
- Request and response handling
- Loading, empty, success and error states
- Authentication token attachment patterns
- HTTP interceptors (Angular) and reusable API client (React)
- Form validation
- Pagination and sorting
- Environment-based configuration
- Route protection concepts
- Testing and interview preparation

## Structure

```text
01-frontend-fundamentals/
├── README.md
├── docs/
│   ├── FRONTEND-BACKEND-INTEGRATION.md
│   ├── AUTHENTICATION-FLOW.md
│   ├── ERROR-HANDLING.md
│   ├── FORMS-AND-VALIDATION.md
│   ├── PAGINATION-AND-SORTING.md
│   ├── ENVIRONMENT-CONFIGURATION.md
│   └── INTERVIEW-QA.md
├── architecture/
│   ├── api-integration.mmd
│   └── api-integration.drawio
├── react/
│   ├── README.md
│   ├── package.json
│   ├── index.html
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── src/
└── angular/
    ├── README.md
    └── examples/
```

## Prerequisites

- Node.js LTS and npm
- React example: install dependencies with `npm install`
- Angular examples: use an Angular CLI workspace matching the Angular version selected by the consuming project; copy the examples into that workspace
- A Spring Boot API implementing the documented employee endpoints, or adjust the API base URL and contract for your backend

## React example – run locally

```bash
cd react
npm install
npm run dev
```

Set `VITE_API_BASE_URL` in a local `.env` file if the API is not available at `http://localhost:8080/api/v1`.

## Angular examples – usage

The Angular folder contains standalone Angular source examples intended to be copied into an Angular CLI application. See `angular/README.md` for integration instructions and required providers.

## Expected API contract

The examples use:

- `GET /employees?page=0&size=10&sort=lastName,asc`
- `POST /employees`
- `GET /employees/{id}`

The list response uses `content`, `page`, `size`, `totalElements` and `totalPages`. Adapt the types if your backend uses a different contract.

## Security notes

- Browser applications are public clients. Never embed client secrets in frontend code.
- The demo uses an in-memory token-provider seam and does not implement a production identity provider.
- Prefer Authorization Code + PKCE with an OIDC provider for production user authentication.
- For browser sessions, evaluate Secure, HttpOnly, SameSite cookies and CSRF protection with the backend team.
- Frontend route guards improve navigation UX; backend authorization remains mandatory.

## Quality checklist

- [ ] Configure the API base URL per environment
- [ ] Handle loading, empty and error states
- [ ] Validate user input on both frontend and backend
- [ ] Avoid exposing access tokens or sensitive data in logs
- [ ] Add unit tests for API clients and components
- [ ] Add end-to-end tests for critical journeys
- [ ] Verify CORS and authentication behavior against the real backend

## Related portfolio categories

- `02-react-applications`
- `03-angular-applications`
- `04-springboot-backend-applications`
- `08-fullstack-security`
- `09-testing-quality`
