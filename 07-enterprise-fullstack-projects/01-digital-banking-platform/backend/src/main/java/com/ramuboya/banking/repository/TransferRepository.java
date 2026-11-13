package com.ramuboya.banking.repository;
import com.ramuboya.banking.domain.Transfer; import org.springframework.data.jpa.repository.JpaRepository; import java.util.List;
public interface TransferRepository extends JpaRepository<Transfer,Long>{ List<Transfer> findTop20ByOrderByCreatedAtDesc(); }
