package com.ramuboya.customer360.domain;
import jakarta.persistence.*; import java.time.Instant;
@Entity @Table(name="customers")
public class Customer {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private String firstName; @Column(nullable=false) private String lastName;
 @Column(nullable=false,unique=true) private String email; private String segment; private String status; private Instant createdAt;
 protected Customer(){}
 public Customer(String f,String l,String e,String s,String st){firstName=f;lastName=l;email=e;segment=s;status=st;createdAt=Instant.now();}
 public Long getId(){return id;} public String getFirstName(){return firstName;} public String getLastName(){return lastName;} public String getEmail(){return email;} public String getSegment(){return segment;} public String getStatus(){return status;} public Instant getCreatedAt(){return createdAt;}
}
