package com.ramuboya.backend;

import jakarta.persistence.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@Entity
class Department {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Long id;
    @NotBlank String name;
    protected Department() {}
    Department(String name) { this.name = name; }
    Long getId() { return id; }
    String getName() { return name; }
}
interface DepartmentRepository extends JpaRepository<Department, Long> {}

@RestController
@RequestMapping("/api/v1/departments")
class DepartmentController {
    private final DepartmentRepository repository;
    DepartmentController(DepartmentRepository repository) { this.repository = repository; }
    @GetMapping Page<Department> findAll(Pageable pageable) { return repository.findAll(pageable); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    Department create(@Valid @RequestBody DepartmentRequest request) {
        return repository.save(new Department(request.name()));
    }
    @GetMapping("/{id}") Department find(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }
    record DepartmentRequest(@NotBlank String name) {}
}
