package com.ramuboya.banking.service;
import com.ramuboya.banking.domain.*; import com.ramuboya.banking.repository.*; import org.springframework.stereotype.Service; import org.springframework.transaction.annotation.Transactional; import org.springframework.web.server.ResponseStatusException; import org.springframework.http.HttpStatus; import java.math.BigDecimal; import java.util.*;
@Service
public class BankingService {
 private final AccountRepository accounts; private final TransferRepository transfers;
 public BankingService(AccountRepository a,TransferRepository t){accounts=a;transfers=t;}
 public List<Account> accounts(){return accounts.findAll();}
 public List<Transfer> transfers(){return transfers.findTop20ByOrderByCreatedAtDesc();}
 @Transactional public Transfer transfer(String from,String to,BigDecimal amount){
  if(amount==null||amount.compareTo(BigDecimal.ZERO)<=0) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Amount must be positive");
  Account source=accounts.findByAccountNumber(from).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Source account not found"));
  Account target=accounts.findByAccountNumber(to).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Destination account not found"));
  if(source.getId().equals(target.getId())) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Accounts must be different");
  if(source.getBalance().compareTo(amount)<0) throw new ResponseStatusException(HttpStatus.CONFLICT,"Insufficient funds");
  if(!source.getCurrency().equals(target.getCurrency())) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Currency mismatch");
  source.debit(amount); target.credit(amount); accounts.save(source); accounts.save(target);
  return transfers.save(new Transfer(from,to,amount));
 }
}
