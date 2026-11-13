package com.ramuboya.employeemanagementportal.employee;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/v1/employees") public class EmployeeController {
  private final EmployeeService service;
  public EmployeeController(EmployeeService s) {service=s;}
  public record EmployeeRequest(@NotBlank String name,@NotBlank @Email String email,@NotBlank String department) {}
  public record EmployeeResponse(Long id,String name,String email,String department) {static EmployeeResponse from(Employee e) {return new EmployeeResponse(e.getId(),e.getName(),e.getEmail(),e.getDepartment());}}
  @PostMapping @ResponseStatus(HttpStatus.CREATED) public EmployeeResponse create(@Valid @RequestBody EmployeeRequest r) {return EmployeeResponse.from(service.create(r.name(),r.email(),r.department()));}
  @GetMapping public List<EmployeeResponse> all() {return service.findAll().stream().map(EmployeeResponse::from).toList();}
  @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) {service.delete(id);}
}
