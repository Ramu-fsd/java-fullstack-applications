# API contract

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/accounts` | List demo accounts |
| GET | `/api/transfers` | List latest 20 transfers |
| POST | `/api/transfers` | Execute a simulated internal transfer |
| GET | `/actuator/health` | Service health |

POST body:
```json
{"fromAccount":"10000001","toAccount":"10000002","amount":250.00}
```
Success: `201 Created` with transfer record. Validation/business errors return an appropriate 4xx response with an error message.
