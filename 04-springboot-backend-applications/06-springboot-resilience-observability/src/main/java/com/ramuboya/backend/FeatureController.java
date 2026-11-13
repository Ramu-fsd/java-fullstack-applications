package com.ramuboya.backend;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;
import org.springframework.web.bind.annotation.*;
import org.springframework.stereotype.Service;

@RestController
@RequestMapping("/api/v1/partners")
class PartnerController {
    private final PartnerService service;
    PartnerController(PartnerService service) { this.service = service; }
    @GetMapping("/status") String status() { return service.fetchStatus(); }
}
@Service
class PartnerService {
    @CircuitBreaker(name = "partner", fallbackMethod = "fallback")
    @Retry(name = "partner")
    String fetchStatus() {
        // Replace with a bounded-timeout HTTP client call.
        return "Partner available";
    }
    String fallback(Throwable error) { return "Partner temporarily unavailable"; }
}
