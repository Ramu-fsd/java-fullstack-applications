# Example contract assertions

For `POST /api/employees`:
- Valid request returns `201`.
- Response has numeric `id`, string `name`, valid `email`, and numeric `salary`.
- Missing name or invalid email returns `400`.
- Duplicate email returns `409`.
- Response content type is `application/json`.

For `GET /api/employees`:
- Returns `200` and an array.
- Every element conforms to the Employee schema.
- Empty collection is `[]`, not `null`.
