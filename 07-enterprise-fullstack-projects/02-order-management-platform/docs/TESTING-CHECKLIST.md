# Testing checklist

- [ ] Backend context loads with `mvn test`
- [ ] API happy path returns expected response
- [ ] Invalid input returns 4xx with a safe error response
- [ ] Domain invariants are tested at service level
- [ ] Frontend production build succeeds with `npm run build`
- [ ] Empty, loading, and error states are reviewed
- [ ] Browser layout is checked at desktop and mobile widths
