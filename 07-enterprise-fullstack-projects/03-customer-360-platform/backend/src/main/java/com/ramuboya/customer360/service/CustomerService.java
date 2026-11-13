package com.ramuboya.customer360.service;
import com.ramuboya.customer360.domain.Customer; import com.ramuboya.customer360.repository.CustomerRepository; import org.springframework.stereotype.Service; import java.util.*;
@Service public class CustomerService {
 private final CustomerRepository repo; public CustomerService(CustomerRepository r){repo=r;}
 public List<Customer> search(String q){if(q==null||q.isBlank())return repo.findAll();String term=q.trim();return repo.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCase(term,term,term);}
 public Customer get(Long id){return repo.findById(id).orElseThrow(()->new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.NOT_FOUND,"Customer not found"));}
}
