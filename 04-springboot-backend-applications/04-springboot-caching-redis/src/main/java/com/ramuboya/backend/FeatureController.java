package com.ramuboya.backend;

import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.bind.annotation.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.Map;

@Configuration @EnableCaching class CacheConfiguration {}
@RestController
@RequestMapping("/api/v1/catalog")
class CatalogController {
    private final Map<Long, String> catalog = new ConcurrentHashMap<>(Map.of(1L, "Payment account", 2L, "Savings account"));
    @GetMapping("/{id}") @Cacheable(cacheNames = "catalog", key = "#id")
    String find(@PathVariable Long id) {
        String item = catalog.get(id);
        if (item == null) throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.NOT_FOUND);
        return item;
    }
    @PutMapping("/{id}") @CacheEvict(cacheNames = "catalog", key = "#id")
    String update(@PathVariable Long id, @RequestBody String value) { catalog.put(id, value); return value; }
}
