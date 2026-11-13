# Security test cases

| Scenario | Expected |
|---|---|
| No token to public status | 200 |
| No token to profile | 401 |
| Expired or invalid signature | 401 |
| Token from untrusted issuer | 401 |
| Valid token without REPORT_READER to reports | 403 |
| REPORT_READER token to reports | 200 |
| REPORT_READER token to admin action | 403 |
| ADMIN token to admin action | 200 |
| Missing/incorrect bearer prefix | 401 |

Automate these with Spring Security test support and signed test JWTs; include identity-provider integration tests in CI where practical.
