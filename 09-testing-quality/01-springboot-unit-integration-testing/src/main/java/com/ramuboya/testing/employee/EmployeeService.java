package com.ramuboya.testing.employee;
import java.math.BigDecimal; import java.util.List;
import org.springframework.stereotype.Service; import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException; import org.springframework.http.HttpStatus;
@Service
public class EmployeeService {
 private final EmployeeRepository repository;
 public EmployeeService(EmployeeRepository repository){this.repository=repository;}
 public List<Employee> findAll(){return repository.findAll();}
 @Transactional public Employee create(String name,String email,BigDecimal salary){
  if(salary==null||salary.signum()<=0)throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Salary must be positive");
  if(repository.findByEmailIgnoreCase(email).isPresent())throw new ResponseStatusException(HttpStatus.CONFLICT,"Email already exists");
  return repository.save(new Employee(name.trim(),email.trim().toLowerCase(),salary));
 }
}
