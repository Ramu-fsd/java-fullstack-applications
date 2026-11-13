# Spring Boot TLS configuration reference

Example server-side configuration (paths and passwords must come from a secret manager or mounted secret):

```yaml
server:
  ssl:
    enabled: true
    key-store: ${SERVER_KEYSTORE_PATH}
    key-store-password: ${SERVER_KEYSTORE_PASSWORD}
    key-store-type: PKCS12
    trust-store: ${SERVER_TRUSTSTORE_PATH}
    trust-store-password: ${SERVER_TRUSTSTORE_PASSWORD}
    trust-store-type: PKCS12
    client-auth: need
```

For an outbound `WebClient` or HTTP client, configure a client key manager (client certificate/private key) and trust manager (trusted server CA). Exact APIs differ by HTTP client and Spring version. Verify hostname/SAN validation remains enabled; never disable certificate validation to make a connection succeed.
