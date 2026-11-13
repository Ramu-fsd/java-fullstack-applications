package com.ramuboya.bankingcustomerportal.account;
import jakarta.persistence.*;import java.math.BigDecimal;
@Entity @Table(name="bank_accounts") public class BankAccount {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false,unique=true,length=24) private String accountNumber;
  @Column(nullable=false,length=120) private String accountHolder;
  @Column(nullable=false,length=3) private String currency;
  @Column(nullable=false,precision=19,scale=2) private BigDecimal availableBalance;
  protected BankAccount() {}
  public BankAccount(String n,String h,String c,BigDecimal b) {accountNumber=n;accountHolder=h;currency=c;availableBalance=b;}
  public Long getId() {return id;} public String getAccountNumber() {return accountNumber;} public String getAccountHolder() {return accountHolder;} public String getCurrency() {return currency;} public BigDecimal getAvailableBalance() {return availableBalance;}
}
