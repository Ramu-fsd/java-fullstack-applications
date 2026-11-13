package com.ramuboya.banking.config;
import com.ramuboya.banking.domain.Account; import com.ramuboya.banking.repository.AccountRepository; import org.springframework.boot.CommandLineRunner; import org.springframework.context.annotation.Bean; import org.springframework.context.annotation.Configuration; import java.math.BigDecimal;
@Configuration public class DataInitializer {
 @Bean CommandLineRunner seed(AccountRepository repo){return args->{if(repo.count()==0){repo.save(new Account("10000001","Aarav Sharma",new BigDecimal("125000.00"),"INR"));repo.save(new Account("10000002","Diya Reddy",new BigDecimal("85000.00"),"INR"));repo.save(new Account("10000003","Kabir Mehta",new BigDecimal("210000.00"),"INR"));}};}
}
