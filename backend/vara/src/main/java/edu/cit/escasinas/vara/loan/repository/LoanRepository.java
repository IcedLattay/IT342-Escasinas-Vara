package edu.cit.escasinas.vara.loan.repository;

import edu.cit.escasinas.vara.loan.model.Loan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LoanRepository extends JpaRepository<Loan, Long> {
}
