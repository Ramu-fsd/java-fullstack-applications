# Local setup

## Backend
```bash
cd backend
mvn spring-boot:run
```
The API starts on `http://localhost:8080`. Seed accounts are inserted automatically.

## Frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

## Demo transfer
Transfer a positive amount between accounts `10000001`, `10000002`, and `10000003`. The API checks account existence, same-account transfers, currency compatibility, and available balance in one transaction.
