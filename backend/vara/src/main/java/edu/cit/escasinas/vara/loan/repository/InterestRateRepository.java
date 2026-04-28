package edu.cit.escasinas.vara.loan.repository;

import edu.cit.escasinas.vara.loan.model.InterestRate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface InterestRateRepository extends JpaRepository<InterestRate, Long> {
}
