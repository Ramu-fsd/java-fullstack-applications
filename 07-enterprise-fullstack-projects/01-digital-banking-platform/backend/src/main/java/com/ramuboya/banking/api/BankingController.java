package com.ramuboya.banking.api;
import com.ramuboya.banking.domain.*; import com.ramuboya.banking.service.BankingService; import jakarta.validation.Valid; import jakarta.validation.constraints.*; import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.math.BigDecimal; import java.util.*;
@RestController @RequestMapping("/api")
@CrossOrigin(origins="http://localhost:5173")
public class BankingController {
 private final BankingService service; public BankingController(BankingService s){service=s;}
 @GetMapping("/accounts") public List<Account> accounts(){return service.accounts();}
 @GetMapping("/transfers") public List<Transfer> transfers(){return service.transfers();}
 @PostMapping("/transfers") public ResponseEntity<Transfer> transfer(@Valid @RequestBody TransferRequest r){return ResponseEntity.status(HttpStatus.CREATED).body(service.transfer(r.fromAccount(),r.toAccount(),r.amount()));}
 public record TransferRequest(@NotBlank String fromAccount,@NotBlank String toAccount,@NotNull @DecimalMin("0.01") BigDecimal amount){}
}
