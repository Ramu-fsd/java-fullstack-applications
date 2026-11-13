package com.ramuboya.testing.employee;
import java.math.BigDecimal; import java.util.List;
import jakarta.validation.Valid; import jakarta.validation.constraints.*;
import org.springframework.http.*; import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/employees")
public class EmployeeController {
 private final EmployeeService service; public EmployeeController(EmployeeService service){this.service=service;}
 @GetMapping public List<Employee> all(){return service.findAll();}
 @PostMapping public ResponseEntity<Employee> create(@Valid @RequestBody CreateEmployee request){
  return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request.name(),request.email(),request.salary()));
 }
 public record CreateEmployee(@NotBlank String name,@NotBlank @Email String email,@NotNull @DecimalMin("0.01") BigDecimal salary){}
}
