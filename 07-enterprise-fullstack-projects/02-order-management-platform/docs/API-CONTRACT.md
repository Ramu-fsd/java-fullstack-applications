# API contract

- `GET /api/orders` – list orders
- `POST /api/orders` – create order; body `{ "customerName":"Aarav Sharma", "product":"Monitor", "total":18999 }`
- `PATCH /api/orders/{id}/status` – body `{ "status":"CONFIRMED" }`

The backend enforces positive totals and valid lifecycle transitions.
