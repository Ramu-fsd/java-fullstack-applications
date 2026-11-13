# Angular + Spring Boot Full-Stack Applications

Three independently runnable full-stack applications using Angular standalone components, TypeScript, Java 21 and Spring Boot.

| Project | Angular frontend | Spring Boot backend | Focus |
|---|---|---|---|
| 01 Employee Management Portal | Standalone components, signals, HttpClient | REST, JPA, H2, validation | CRUD and forms |
| 02 Task Management Application | Signals, computed filters, HttpClient | REST, JPA, H2 | Workflow and status transitions |
| 03 Banking Customer Portal | Dashboard components, HttpClient | REST, JPA, H2 | Accounts and transaction history |

## Prerequisites
- JDK 21
- Maven 3.9+
- Node.js version supported by the current Angular release
- npm
- Angular CLI (optional; the npm scripts use the local CLI)

## Run an application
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
npm start
```
Frontend default: `http://localhost:4200`; backend default: `http://localhost:8080`.

## Technology
Angular standalone APIs, TypeScript, Signals, HttpClient, Java 21, Spring Boot 3.5.16, Spring MVC, Spring Data JPA, H2 and Jakarta Validation.

## Architecture
Angular components render the UI and manage view state. Angular services encapsulate HTTP calls. Spring MVC controllers expose versioned REST APIs, services own business rules, repositories own persistence and H2 provides local storage.

## Author
Rama Boya  
GitHub: https://github.com/ramu-fsd  
Repository: https://github.com/ramu-fsd/fullstack-applications  
LinkedIn: https://www.linkedin.com/in/ramuboya

## Important
Synthetic local demo data only. The banking portal is read-only and is not a production banking system. Add production-grade identity, authorization, ledger, audit, idempotency and regulatory controls before any real-world use.
