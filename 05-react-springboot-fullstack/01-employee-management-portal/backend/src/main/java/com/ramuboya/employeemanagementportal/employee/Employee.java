package com.ramuboya.employeemanagementportal.employee;
import jakarta.persistence.*;
@Entity @Table(name="employees") public class Employee {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false,length=120) private String name;
  @Column(nullable=false,unique=true,length=160) private String email;
  @Column(nullable=false,length=80) private String department;
  protected Employee() {}
  public Employee(String n,String e,String d) {name=n;email=e;department=d;}
  public Long getId() {return id;} public String getName() {return name;} public String getEmail() {return email;} public String getDepartment() {return department;}
}
