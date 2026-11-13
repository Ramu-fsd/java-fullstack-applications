package com.ramuboya.bankingcustomerportal.account;
import com.ramuboya.bankingcustomerportal.transaction.*;import org.springframework.web.bind.annotation.*;import java.math.BigDecimal;import java.time.Instant;import java.util.List;
@RestController @RequestMapping("/api/v1/accounts") public class AccountController {
  private final BankAccountRepository accounts;private final AccountTransactionRepository tx;
  public AccountController(BankAccountRepository a,AccountTransactionRepository t) {accounts=a;tx=t;}
  public record AccountResponse(Long id,String accountNumber,String accountHolder,String currency,BigDecimal availableBalance) {static AccountResponse from(BankAccount a) {return new AccountResponse(a.getId(),a.getAccountNumber(),a.getAccountHolder(),a.getCurrency(),a.getAvailableBalance());}}
  public record TransactionResponse(Long id,String reference,String description,BigDecimal amount,String direction,Instant occurredAt) {static TransactionResponse from(AccountTransaction t) {return new TransactionResponse(t.getId(),t.getReference(),t.getDescription(),t.getAmount(),t.getDirection(),t.getOccurredAt());}}
  @GetMapping public List<AccountResponse> all() {return accounts.findAll().stream().map(AccountResponse::from).toList();}
  @GetMapping("/{id}/transactions") public List<TransactionResponse> transactions(@PathVariable Long id) {if(!accounts.existsById(id))throw new IllegalArgumentException("Account not found: "+id);return tx.findByAccountIdOrderByOccurredAtDesc(id).stream().map(TransactionResponse::from).toList();}
}
