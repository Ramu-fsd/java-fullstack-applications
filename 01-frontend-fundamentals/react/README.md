# React API Integration Example

**Author:** Rama Boya

A small React + TypeScript + Vite application demonstrating employee listing, loading/error/empty states, search, pagination, a reusable API client and a typed create form.

## Run

```bash
npm install
npm run dev
```

Optional local `.env`:

```dotenv
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

The app expects the API contract described in the parent README. The token provider is deliberately a no-op seam; connect it to a real OIDC/session solution before using protected APIs.

## Notes

- `src/api/http.ts`: shared fetch wrapper and error normalization
- `src/features/employees/`: feature API, types and UI
- `src/components/`: reusable loading/error states
- `src/App.tsx`: application composition
