package edu.cit.escasinas.vara.loan.repository;

import edu.cit.escasinas.vara.loan.enums.LoanRequestStatus;
import edu.cit.escasinas.vara.loan.model.LoanRequest;
import edu.cit.escasinas.vara.user.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LoanRequestRepository extends JpaRepository<LoanRequest, Long> {
    Page<LoanRequest> findByOwnerAndStatus(
            User owner,
            LoanRequestStatus status,
            Pageable pageable
    );
}
