# Local setup

## 1. Start Keycloak
From this directory:
```bash
docker compose up -d
```
Open `http://localhost:8089`, sign in to the admin console using the local bootstrap credentials shown in `docker-compose.yml`, and select realm `portfolio`. The realm import creates demo users and roles.

Demo user credentials:
- `report.user` / `ChangeMe-Reader-123!` – `REPORT_READER`
- `admin.user` / `ChangeMe-Admin-123!` – `REPORT_READER`, `ADMIN`

These are disposable local-only credentials. Never reuse them.

## 2. Start the API
```bash
cd backend
mvn spring-boot:run
```
The API listens on `http://localhost:8083`. It validates JWT signature and issuer against Keycloak's discovery/JWKS endpoints.

## 3. Obtain a token for local API testing
For a quick local-only test, use Keycloak's account console or configure a confidential test client and authorization-code flow. The demo client is a public browser client and has direct-access password grants disabled. Do not enable password grants for production merely to simplify testing.

## 4. Start the frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`, paste a valid access token, and call the endpoints.

## Expected authorization
- `GET /api/public/status`: anonymous access
- `GET /api/profile`: any valid token
- `GET /api/reports`: `REPORT_READER` or `ADMIN`
- `POST /api/admin/cache/evict`: `ADMIN`
