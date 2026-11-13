package com.ramuboya.banking.domain;
import jakarta.persistence.*; import java.math.BigDecimal; import java.time.Instant;
@Entity
public class Transfer {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 private String fromAccount; private String toAccount; private BigDecimal amount; private String status; private Instant createdAt;
 protected Transfer(){}
 public Transfer(String from,String to,BigDecimal amount){this.fromAccount=from;this.toAccount=to;this.amount=amount;this.status="COMPLETED";this.createdAt=Instant.now();}
 public Long getId(){return id;} public String getFromAccount(){return fromAccount;} public String getToAccount(){return toAccount;} public BigDecimal getAmount(){return amount;} public String getStatus(){return status;} public Instant getCreatedAt(){return createdAt;}
}
