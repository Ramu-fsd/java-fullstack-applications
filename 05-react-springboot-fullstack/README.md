# React + Spring Boot Full-Stack Applications

Three independent end-to-end applications built with React, TypeScript, Java 21 and Spring Boot 3.5.16.

| Project | Focus |
|---|---|
| 01 Employee Management Portal | CRUD, forms, validation, REST integration |
| 02 Task Management Application | Task lifecycle, status updates, filtering |
| 03 Banking Customer Portal | Account dashboard, balances, transaction history |

## Prerequisites
- JDK 21
- Maven 3.9+
- Node.js 20.19+ or 22.12+
- npm

## Run each application
Backend terminal:
```bash
cd <project>/backend
mvn clean test
mvn spring-boot:run
```
Frontend terminal:
```bash
cd <project>/frontend
npm install
npm run dev
npm run build
```
Frontend: `http://localhost:5173`; backend: `http://localhost:8080`.

## Stack
React 19, TypeScript, Vite, Fetch API, Java 21, Spring Boot 3.5.16, Spring MVC, Spring Data JPA, H2, Jakarta Validation and Spring Boot Test.

Each project contains independent frontend/backend folders, API contract, requirements, interview Q&A, HLD, Mermaid diagram and editable Draw.io diagram.

## Author
Rama Boya  
GitHub: https://github.com/ramu-fsd  
Repository: https://github.com/ramu-fsd/fullstack-applications  
LinkedIn: https://www.linkedin.com/in/ramuboya

## Important
Synthetic local demo data only. H2 is used for local development. The banking portal is read-only and is not a production banking system. Authentication, ledger controls, fraud controls, idempotency and regulatory controls are outside this learning scope.
