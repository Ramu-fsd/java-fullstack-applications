# mTLS interview questions

1. TLS vs mTLS? TLS authenticates the server to the client; mTLS also authenticates the client to the server.
2. Does a valid client certificate authorize every API? No. It establishes peer identity; application policy still authorizes actions.
3. What is SAN? Subject Alternative Name; modern identity validation should use SAN rather than relying on the legacy Common Name.
4. What are truststore and keystore? A truststore contains trusted CA/certificates; a keystore contains the local identity certificate and private key.
5. How do you rotate certificates without downtime? Issue new certificates, distribute overlapping trust, roll clients/servers gradually, verify, then retire old trust material.
6. How does mTLS work with a public browser? Browser client-certificate authentication is possible in managed environments but is usually unsuitable for general consumer access. Public browser flows commonly use OIDC/OAuth2; mTLS is more typical for workload-to-workload or managed enterprise clients.
