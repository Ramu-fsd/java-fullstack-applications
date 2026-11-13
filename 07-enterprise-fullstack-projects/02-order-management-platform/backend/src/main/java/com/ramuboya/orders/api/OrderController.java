package com.ramuboya.orders.api;
import com.ramuboya.orders.domain.CustomerOrder; import com.ramuboya.orders.service.OrderService; import jakarta.validation.Valid; import jakarta.validation.constraints.*; import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.math.BigDecimal; import java.util.*;
@RestController @RequestMapping("/api/orders") @CrossOrigin(origins="http://localhost:4200")
public class OrderController {
 private final OrderService service; public OrderController(OrderService s){service=s;}
 @GetMapping public List<CustomerOrder> all(){return service.all();}
 @PostMapping public ResponseEntity<CustomerOrder> create(@Valid @RequestBody CreateOrder r){return ResponseEntity.status(HttpStatus.CREATED).body(service.create(r.customerName(),r.product(),r.total()));}
 @PatchMapping("/{id}/status") public CustomerOrder status(@PathVariable Long id,@Valid @RequestBody StatusRequest r){return service.updateStatus(id,r.status());}
 public record CreateOrder(@NotBlank String customerName,@NotBlank String product,@NotNull @DecimalMin("0.01") BigDecimal total){}
 public record StatusRequest(@NotBlank @Pattern(regexp="CONFIRMED|FULFILLED|CANCELLED") String status){}
}
