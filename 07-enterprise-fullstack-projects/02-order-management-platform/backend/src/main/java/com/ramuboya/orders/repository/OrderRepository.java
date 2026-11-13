package com.ramuboya.orders.repository; import com.ramuboya.orders.domain.CustomerOrder; import org.springframework.data.jpa.repository.JpaRepository;
public interface OrderRepository extends JpaRepository<CustomerOrder,Long>{}
