# Interview questions

1. Why use `BigDecimal` for money?  
   Binary floating-point cannot exactly represent many decimal fractions; `BigDecimal` supports explicit decimal precision and rounding.

2. Why is `@Transactional` on the service method?  
   The transfer is a single business operation involving multiple writes. The transaction prevents partial debit/credit persistence.

3. What happens if the destination account update fails?  
   The transaction rolls back, assuming the failure is propagated and the work uses the same transaction manager.

4. How would you prevent duplicate transfers?  
   Require an idempotency key, persist its result under a uniqueness constraint, and return the prior result for duplicate requests.

5. How would you evolve this for a bank?  
   Introduce immutable double-entry ledger entries, authorization, fraud/risk checks, limits, reconciliation, outbox-based events, and operational controls.
