package edu.cit.escasinas.vara.loan.repository;

import edu.cit.escasinas.vara.loan.enums.LoanStatus;
import edu.cit.escasinas.vara.loan.model.Loan;
import edu.cit.escasinas.vara.user.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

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
}
