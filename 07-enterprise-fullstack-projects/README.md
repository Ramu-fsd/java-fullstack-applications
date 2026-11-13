# 07 – Enterprise Full-Stack Projects

A portfolio category containing three domain-oriented full-stack applications designed to demonstrate enterprise engineering practices beyond basic CRUD.

## Projects

| Project | Frontend | Backend | Focus |
|---|---|---|---|
| 01 Digital Banking Platform | React + TypeScript | Java 21, Spring Boot, JPA, H2 | Accounts, balances, transfers, audit trail |
| 02 Order Management Platform | Angular standalone + TypeScript | Java 21, Spring Boot, JPA, H2 | Order lifecycle, status transitions, validation |
| 03 Customer 360 Platform | React + TypeScript | Java 21, Spring Boot, JPA, H2 | Customer search, profile aggregation, interaction history |

## Engineering themes
- Clear separation of frontend and backend responsibilities
- DTO-based REST APIs and validation
- Centralized exception handling
- Domain-oriented service boundaries
- Pagination/search patterns where appropriate
- Audit-friendly domain events and timestamps
- Health endpoint and environment-based configuration
- Automated backend unit tests and frontend build scripts
- Architecture notes, API contracts, ADRs, NFRs, and interview questions

## Prerequisites
- Java 21
- Maven 3.9+
- Node.js 20+
- npm
- Angular CLI is not required globally; use the project's npm scripts.

## Local development
Each project contains its own `frontend/` and `backend/` directories. Follow that project's `docs/LOCAL-SETUP.md`.

> These are portfolio/demo applications. They use synthetic data and H2 by default. Do not use them for real financial transactions or production customer data without security, compliance, resilience, and operational hardening.

## Author
**Rama Boya**  
GitHub: https://github.com/ramu-fsd  
LinkedIn: https://www.linkedin.com/in/ramuboya
