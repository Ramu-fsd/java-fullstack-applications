package com.ramuboya.orders.domain;
import jakarta.persistence.*; import java.math.BigDecimal; import java.time.Instant;
@Entity @Table(name="customer_orders")
public class CustomerOrder {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private String customerName;
 @Column(nullable=false) private String product;
 @Column(nullable=false,precision=19,scale=2) private BigDecimal total;
 @Column(nullable=false) private String status;
 @Column(nullable=false) private Instant createdAt;
 protected CustomerOrder(){}
 public CustomerOrder(String c,String p,BigDecimal t){customerName=c;product=p;total=t;status="CREATED";createdAt=Instant.now();}
 public Long getId(){return id;} public String getCustomerName(){return customerName;} public String getProduct(){return product;} public BigDecimal getTotal(){return total;} public String getStatus(){return status;} public Instant getCreatedAt(){return createdAt;}
 public void changeStatus(String s){status=s;}
}
