package com.ramuboya.banking.domain;
import jakarta.persistence.*;
import java.math.BigDecimal;
@Entity
@Table(name="accounts")
public class Account {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false, unique=true) private String accountNumber;
 @Column(nullable=false) private String customerName;
 @Column(nullable=false, precision=19, scale=2) private BigDecimal balance;
 @Column(nullable=false) private String currency;
 protected Account() {}
 public Account(String accountNumber,String customerName,BigDecimal balance,String currency){this.accountNumber=accountNumber;this.customerName=customerName;this.balance=balance;this.currency=currency;}
 public Long getId(){return id;} public String getAccountNumber(){return accountNumber;} public String getCustomerName(){return customerName;} public BigDecimal getBalance(){return balance;} public String getCurrency(){return currency;}
 public void debit(BigDecimal amount){balance=balance.subtract(amount);} public void credit(BigDecimal amount){balance=balance.add(amount);}
}
