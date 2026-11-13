package com.ramuboya.customer360.api;
import com.ramuboya.customer360.domain.Customer; import com.ramuboya.customer360.service.CustomerService; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/customers") @CrossOrigin(origins="http://localhost:5173")
public class CustomerController {
 private final CustomerService service; public CustomerController(CustomerService s){service=s;}
 @GetMapping public List<Customer> search(@RequestParam(required=false) String q){return service.search(q);}
 @GetMapping("/{id}") public Customer get(@PathVariable Long id){return service.get(id);}
}
