# Interview questions

1. Why should the backend enforce state transitions even when the UI hides invalid actions?  
   Clients are untrusted and multiple clients may call the API; business invariants belong on the server.

2. How would you handle two operators updating the same order?  
   Use optimistic locking with a version column or a carefully scoped pessimistic lock for critical transitions.

3. How would you notify shipping when an order is confirmed?  
   Persist an outbox event in the same transaction, then publish asynchronously with idempotent consumers.

4. How would you support millions of orders?  
   Add database indexes, cursor/keyset pagination, read models, caching for reference data, and partitioning based on measured access patterns.
