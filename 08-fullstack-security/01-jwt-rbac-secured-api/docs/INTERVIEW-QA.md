# Interview Q&A

1. Authentication vs authorization?  
   Authentication establishes identity; authorization determines permitted actions.

2. What is an OAuth2 Resource Server?  
   An API that accepts and validates access tokens, then applies authorization policies.

3. What does OIDC add to OAuth2?  
   An identity layer, including standardized authentication claims and ID tokens.

4. Why validate JWT signature, issuer, expiry, and audience?  
   Signature validates integrity and trusted signing; issuer identifies the authority; time claims constrain validity; audience ensures the token was intended for this API.

5. 401 vs 403?  
   401 means authentication is absent or invalid; 403 means the caller is authenticated but lacks permission.

6. Why enforce roles in backend methods?  
   Frontend controls are not security boundaries; APIs must independently enforce authorization.

7. How should signing keys rotate?  
   Publish overlapping keys through JWKS, introduce a new key, sign with it, allow old tokens to expire, then retire the old key.
