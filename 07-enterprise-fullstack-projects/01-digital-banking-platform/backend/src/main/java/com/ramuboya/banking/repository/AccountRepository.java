package com.ramuboya.banking.repository;
import com.ramuboya.banking.domain.Account; import org.springframework.data.jpa.repository.JpaRepository; import java.util.Optional;
public interface AccountRepository extends JpaRepository<Account,Long>{ Optional<Account> findByAccountNumber(String accountNumber); }
