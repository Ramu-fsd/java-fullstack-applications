# API Contract

Base path: `/api/v1`

| Method | Path | Purpose |
|---|---|---|
| GET | `/greetings?name=Rama` | Personalized greeting |
| GET | `/about` | API metadata |

Example: `GET /api/v1/greetings?name=Rama` returns `200 OK` with message, service name and timestamp.
