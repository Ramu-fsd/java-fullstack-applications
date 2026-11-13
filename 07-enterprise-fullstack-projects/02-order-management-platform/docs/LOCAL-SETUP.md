# Local setup

Backend:
```bash
cd backend
mvn spring-boot:run
```
API: `http://localhost:8081/api/orders`

Frontend:
```bash
cd frontend
npm install
npm start
```
Open `http://localhost:4200`.

The API seeds three synthetic orders. Supported transitions: `CREATED -> CONFIRMED -> FULFILLED`; `CREATED` and `CONFIRMED` may also transition to `CANCELLED`. Terminal states cannot transition further.
