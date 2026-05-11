package edu.cit.escasinas.vara.loan.repository;

import edu.cit.escasinas.vara.loan.model.LoanTransaction;
import edu.cit.escasinas.vara.user.model.User;
import edu.cit.escasinas.vara.wallet.model.WalletTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LoanTransactionRepository extends JpaRepository<LoanTransaction, Long> {
    boolean existsByReferenceId(String referenceId);
    List<LoanTransaction> findTop3ByOwnerOrderByCreatedAtDesc(User owner);
}
