package edu.cit.escasinas.vara.loan.repository;

import edu.cit.escasinas.vara.loan.model.LoanOffer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LoanOfferRepository extends JpaRepository<LoanOffer, Long> {
}
