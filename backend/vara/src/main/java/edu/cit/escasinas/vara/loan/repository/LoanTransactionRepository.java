package edu.cit.escasinas.vara.loan.repository;

import edu.cit.escasinas.vara.loan.model.LoanTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LoanTransactionRepository extends JpaRepository<LoanTransaction, Long> {
    boolean existsByReferenceId(String referenceId);
}
