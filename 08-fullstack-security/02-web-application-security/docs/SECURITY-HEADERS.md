# Recommended browser security headers

Example baseline (tune to the application and test compatibility):

```http
Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

HSTS should only be enabled after HTTPS is correctly deployed across the covered hostnames. Start with a short max-age during rollout; preload is a separate commitment. A CSP should be developed from observed application requirements rather than copied blindly.
