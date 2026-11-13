# Project Structure Standards

**Author:** Rama Boya | [GitHub](https://github.com/ramu-fsd) | [LinkedIn](https://www.linkedin.com/in/ramuboya)

## Repository-level structure

```text
06-fullstack-applications/
├── 00-documentation/
├── 01-frontend-fundamentals/
├── 02-react-applications/
├── 03-angular-applications/
├── 04-springboot-backend-applications/
├── 05-react-springboot-fullstack/
├── 06-angular-springboot-fullstack/
├── 07-enterprise-fullstack-projects/
├── 08-fullstack-security/
├── 09-testing-quality/
├── 10-deployment-integration/
├── 11-architecture-case-studies/
├── README.md
├── LICENSE
└── .gitignore
```

## Full-stack project baseline

```text
project-name/
├── README.md
├── architecture/
│   ├── HLD.md
│   ├── LLD.md
│   ├── diagrams/
│   │   ├── system-context.mmd
│   │   └── system-context.drawio
│   └── decisions/
├── documentation/
│   ├── REQUIREMENTS.md
│   ├── API-DOCUMENTATION.md
│   ├── DATABASE-DESIGN.md
│   ├── NFR.md
│   └── INTERVIEW-QA.md
├── frontend/
│   └── application/
├── backend/
│   └── application/
├── database/
│   ├── migrations/
│   └── seed/
├── scripts/
├── deployment/
│   └── docker/
└── .gitignore
```

Adapt this structure to the project's size. Do not create empty folders merely to match the template.

## Backend package guidance

A modular monolith can use feature-oriented packages:

```text
com.example.application/
├── common/
├── configuration/
├── security/
├── employee/
│   ├── api/
│   ├── application/
│   ├── domain/
│   └── infrastructure/
└── Application.java
```

Keep module boundaries explicit. Introduce separate deployable services only when independent scaling, ownership, release cadence or isolation justify them.

## Frontend guidance

```text
src/
├── app/
├── features/
│   └── employees/
│       ├── api/
│       ├── components/
│       ├── hooks-or-state/
│       ├── pages/
│       └── types/
├── shared/
├── routes/
└── main.tsx
```

Angular uses its own bootstrap and routing conventions, but should preserve feature-oriented organization.

## Required project documentation

Every substantial project should explain:
- Business problem, scope and assumptions
- Prerequisites and verified setup commands
- Architecture and key design decisions
- API contract and error format
- Data model and migration approach
- Security model
- Test strategy
- Build/run/deployment instructions
- Known limitations and future improvements
- Interview discussion points
