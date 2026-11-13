package com.ramuboya.backend;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api/v1/products")
class ProductController {
    private final Map<Long, ProductResponse> store = new ConcurrentHashMap<>();
    private long sequence = 0;

    @GetMapping
    Collection<ProductResponse> findAll() { return store.values(); }

    @GetMapping("/{id}")
    ProductResponse findById(@PathVariable Long id) {
        ProductResponse result = store.get(id);
        if (result == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found");
        return result;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    synchronized ProductResponse create(@Valid @RequestBody ProductRequest request) {
        ProductResponse result = new ProductResponse(++sequence, request.name(), request.price());
        store.put(result.id(), result);
        return result;
    }

    record ProductRequest(@NotBlank String name, @Positive BigDecimal price) {}
    record ProductResponse(Long id, String name, BigDecimal price) {}
}
