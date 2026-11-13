package com.ramuboya.testing.employee;
import java.math.BigDecimal; import java.util.Optional;
import org.junit.jupiter.api.Test; import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks; import org.mockito.Mock; import org.mockito.junit.jupiter.MockitoExtension;
import static org.mockito.Mockito.*; import static org.junit.jupiter.api.Assertions.*;
import org.springframework.web.server.ResponseStatusException;
@ExtendWith(MockitoExtension.class)
class EmployeeServiceTest {
 @Mock EmployeeRepository repository; @InjectMocks EmployeeService service;
 @Test void createsEmployeeAndNormalizesEmail(){
  when(repository.findByEmailIgnoreCase("ramu@example.test")).thenReturn(Optional.empty());
  when(repository.save(any(Employee.class))).thenAnswer(i->i.getArgument(0));
  Employee saved=service.create(" Rama ","RAMU@example.test",new BigDecimal("125000"));
  assertEquals("Rama",saved.getName()); assertEquals("ramu@example.test",saved.getEmail());
 }
 @Test void rejectsDuplicateEmail(){
  when(repository.findByEmailIgnoreCase("ramu@example.test")).thenReturn(Optional.of(new Employee("Ramu","ramu@example.test",new BigDecimal("1"))));
  assertThrows(ResponseStatusException.class,()->service.create("Ramu","ramu@example.test",new BigDecimal("10")));
  verify(repository,never()).save(any());
 }
 @Test void rejectsNonPositiveSalary(){assertThrows(ResponseStatusException.class,()->service.create("Ramu","ramu@example.test",BigDecimal.ZERO));}
}
