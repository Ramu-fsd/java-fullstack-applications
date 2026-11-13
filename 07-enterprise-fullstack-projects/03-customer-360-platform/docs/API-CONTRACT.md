# API contract

- `GET /api/customers` – list all customers
- `GET /api/customers?q=aarav` – search first name, last name, or email
- `GET /api/customers/{id}` – retrieve one customer

Example response fields: `id`, `firstName`, `lastName`, `email`, `segment`, `status`, `createdAt`.
