package edu.cit.escasinas.vara.loan.repository;

import edu.cit.escasinas.vara.loan.model.InterestRate;
import edu.cit.escasinas.vara.loan.model.LoanOffer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InterestRateRepository extends JpaRepository<InterestRate, Long> {
    List<InterestRate> findByLoanOffer(LoanOffer loanOffer);
}
