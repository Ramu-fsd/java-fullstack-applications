package com.ramuboya.employeemanagementportal.employee;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
@Service @Transactional public class EmployeeService {
  private final EmployeeRepository repo;
  public EmployeeService(EmployeeRepository repo) {this.repo=repo;}
  public Employee create(String n,String e,String d) {if(repo.findByEmail(e).isPresent())throw new IllegalArgumentException("Email already exists");return repo.save(new Employee(n,e,d));}
  @Transactional(readOnly=true) public List<Employee> findAll() {return repo.findAll();}
  public void delete(Long id) {if(!repo.existsById(id))throw new IllegalArgumentException("Employee not found: "+id);repo.deleteById(id);}
}
