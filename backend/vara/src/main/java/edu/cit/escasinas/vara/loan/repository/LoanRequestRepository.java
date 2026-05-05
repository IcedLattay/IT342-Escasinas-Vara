package edu.cit.escasinas.vara.loan.repository;

import edu.cit.escasinas.vara.loan.model.LoanRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LoanRequestRepository extends JpaRepository<LoanRequest, Long> {
    
}
