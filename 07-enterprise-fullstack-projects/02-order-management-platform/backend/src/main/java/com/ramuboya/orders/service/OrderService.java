package com.ramuboya.orders.service;
import com.ramuboya.orders.domain.CustomerOrder; import com.ramuboya.orders.repository.OrderRepository; import org.springframework.stereotype.Service; import org.springframework.transaction.annotation.Transactional; import org.springframework.web.server.ResponseStatusException; import org.springframework.http.HttpStatus; import java.math.BigDecimal; import java.util.*;
@Service public class OrderService {
 private final OrderRepository repo; public OrderService(OrderRepository r){repo=r;}
 public List<CustomerOrder> all(){return repo.findAll();}
 @Transactional public CustomerOrder create(String customer,String product,BigDecimal total){if(total==null||total.signum()<=0)throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Order total must be positive");return repo.save(new CustomerOrder(customer,product,total));}
 @Transactional public CustomerOrder updateStatus(Long id,String status){CustomerOrder o=repo.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Order not found"));String current=o.getStatus();boolean allowed=switch(current){case "CREATED"->List.of("CONFIRMED","CANCELLED").contains(status);case "CONFIRMED"->List.of("FULFILLED","CANCELLED").contains(status);default->false;};if(!allowed)throw new ResponseStatusException(HttpStatus.CONFLICT,"Invalid order status transition");o.changeStatus(status);return repo.save(o);}
}
