package com.ramuboya.bankingcustomerportal.transaction;
import jakarta.persistence.*;import java.math.BigDecimal;import java.time.Instant;
@Entity @Table(name="account_transactions") public class AccountTransaction {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false) private Long accountId;
  @Column(nullable=false,length=40) private String reference;
  @Column(nullable=false,length=120) private String description;
  @Column(nullable=false,precision=19,scale=2) private BigDecimal amount;
  @Column(nullable=false,length=10) private String direction;
  @Column(nullable=false) private Instant occurredAt;
  protected AccountTransaction() {}
  public AccountTransaction(Long a,String r,String d,BigDecimal m,String dir,Instant at) {accountId=a;reference=r;description=d;amount=m;direction=dir;occurredAt=at;}
  public Long getId() {return id;} public Long getAccountId() {return accountId;} public String getReference() {return reference;} public String getDescription() {return description;} public BigDecimal getAmount() {return amount;} public String getDirection() {return direction;} public Instant getOccurredAt() {return occurredAt;}
}
