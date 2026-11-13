package com.ramuboya.backend;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.web.bind.annotation.*;
import java.time.Instant;

@RestController
@RequestMapping("/api/v1/events")
class EventController {
    private final KafkaTemplate<String, OrderEvent> kafka;
    EventController(KafkaTemplate<String, OrderEvent> kafka) { this.kafka = kafka; }
    @PostMapping("/orders") String publish(@RequestBody OrderEvent event) {
        kafka.send("orders.created.v1", event.orderId(), event);
        return "Accepted";
    }
}
record OrderEvent(String orderId, String customerId, Instant occurredAt) {}
@org.springframework.stereotype.Component
class OrderEventConsumer {
    @KafkaListener(topics = "orders.created.v1", groupId = "order-audit")
    void consume(OrderEvent event) {
        // Production consumers must be idempotent and handle poison messages.
        System.out.println("Received order event: " + event.orderId());
    }
}
