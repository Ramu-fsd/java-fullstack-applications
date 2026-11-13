package com.ramuboya.backend;

import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.SpringApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
@EnableFeignClients
public class Application {
    public static void main(String[] args) { SpringApplication.run(Application.class, args); }
}
@FeignClient(name = "customer-service", url = "${clients.customer.url:http://localhost:8081}")
interface CustomerClient {
    @GetMapping("/api/v1/customers/{id}") CustomerView getCustomer(@PathVariable("id") Long id);
}
record CustomerView(Long id, String displayName) {}
@RestController
@RequestMapping("/api/v1/orders")
class OrderController {
    private final CustomerClient customers;
    OrderController(CustomerClient customers) { this.customers = customers; }
    @GetMapping("/{id}/customer") CustomerView customer(@PathVariable Long id) { return customers.getCustomer(id); }
}
