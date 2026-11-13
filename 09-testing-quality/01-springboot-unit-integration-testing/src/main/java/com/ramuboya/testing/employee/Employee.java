package com.ramuboya.testing.employee;
import jakarta.persistence.*; import java.math.BigDecimal;
@Entity @Table(name="employees")
public class Employee {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private String name;
 @Column(nullable=false,unique=true) private String email;
 @Column(nullable=false,precision=12,scale=2) private BigDecimal salary;
 protected Employee(){}
 public Employee(String name,String email,BigDecimal salary){this.name=name;this.email=email;this.salary=salary;}
 public Long getId(){return id;} public String getName(){return name;} public String getEmail(){return email;} public BigDecimal getSalary(){return salary;}
}
