package com.ramuboya.springbootrestapibasics.api;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import java.time.Instant;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
public class GreetingController {
    @GetMapping("/greetings")
    public ResponseEntity<Map<String, Object>> greet(
            @RequestParam(defaultValue = "Developer") String name) {
        return ResponseEntity.ok(Map.of(
            "message", "Hello, " + name + "!",
            "service", "springboot-rest-api-basics",
            "timestamp", Instant.now().toString()
        ));
    }

    @GetMapping("/about")
    public Map<String, String> about() {
        return Map.of("application", "Spring Boot REST API Basics", "apiVersion", "v1");
    }
}
