# mTLS flow

```mermaid
sequenceDiagram
 participant A as Service A (client)
 participant B as Service B (server)
 participant CA as Internal CA
 A->>B: ClientHello
 B-->>A: Server certificate + proof of private key
 A->>A: Validate server chain, SAN, validity, EKU
 B->>A: Request client certificate
 A-->>B: Client certificate + proof of private key
 B->>B: Validate client chain, SAN, validity, EKU
 A->>B: Encrypted application request
 B->>B: Map workload identity to authorization policy
```

Both sides authenticate the peer at the TLS layer. Application authorization is still required after the handshake.
