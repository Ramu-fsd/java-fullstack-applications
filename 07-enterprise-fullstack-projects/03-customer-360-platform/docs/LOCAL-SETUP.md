# Local setup

Backend:
```bash
cd backend
mvn spring-boot:run
```
API: `http://localhost:8082/api/customers`

Frontend:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

Search by first name, last name, or email. Select a row to view its profile summary. Data is synthetic and seeded on startup.
