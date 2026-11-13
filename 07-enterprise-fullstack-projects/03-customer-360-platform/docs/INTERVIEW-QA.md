# Interview questions

1. What is a Customer 360 view?  
   A unified view of customer information assembled from authoritative domains such as identity, accounts, products, and interactions.

2. Would you synchronously call every downstream service for every profile request?  
   Not necessarily. Compare latency and freshness needs; consider a materialized read model fed by events.

3. How would you protect PII?  
   Apply least privilege, field-level masking, encryption in transit/at rest, access auditing, retention controls, and purpose limitation.

4. How would you keep the view current?  
   Use domain events and an idempotent projection consumer, with replay/reconciliation and freshness monitoring.

5. What are the trade-offs between API composition and CQRS?  
   API composition provides fresher data but adds runtime dependency and latency; CQRS/read models improve query latency and isolation but introduce eventual consistency and projection operations.
