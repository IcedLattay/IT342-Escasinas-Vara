package edu.cit.escasinas.vara.loan.repository;

import edu.cit.escasinas.vara.loan.enums.LoanStatus;
import edu.cit.escasinas.vara.loan.model.Loan;
import edu.cit.escasinas.vara.user.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface LoanRepository extends JpaRepository<Loan, Long> {
    Page<Loan> findByLenderAndStatus(
            User lender,
            LoanStatus status,
            Pageable pageable
    );
    Page<Loan> findByBorrowerAndStatus(
            User borrower,
            LoanStatus status,
            Pageable pageable
    );
    @Query("""
        SELECT l
        FROM Loan l
        WHERE (
            (l.lender = :user1 AND l.borrower = :user2)
            OR
            (l.lender = :user2 AND l.borrower = :user1)
        )
        AND l.status = :status
    """)
    Optional<Loan> findOngoingLoanBetweenUsers(
            @Param("user1") User user1,
            @Param("user2") User user2,
            @Param("status") LoanStatus status
    );
}
