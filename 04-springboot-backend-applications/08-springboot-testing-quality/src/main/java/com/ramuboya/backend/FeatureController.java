package com.ramuboya.backend;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/health-checks")
class HealthCheckController {
    private final HealthCheckService service;
    HealthCheckController(HealthCheckService service) { this.service = service; }
    @GetMapping List<String> checks() { return service.runChecks(); }
}
@Service
class HealthCheckService {
    List<String> runChecks() { return List.of("application-context", "database-connectivity-placeholder"); }
}
