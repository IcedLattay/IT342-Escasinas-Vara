package edu.cit.escasinas.vara.loan.repository;

import edu.cit.escasinas.vara.loan.dto.OfferRequestCount;
import edu.cit.escasinas.vara.loan.enums.LoanRequestStatus;
import edu.cit.escasinas.vara.loan.model.LoanOffer;
import edu.cit.escasinas.vara.loan.model.LoanRequest;
import edu.cit.escasinas.vara.user.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LoanRequestRepository extends JpaRepository<LoanRequest, Long> {
    Page<LoanRequest> findByOwnerAndStatus(
            User owner,
            LoanRequestStatus status,
            Pageable pageable
    );
    long countByLoanOffer(LoanOffer loanOffer);
    @Query("""
        SELECT lr.loanOffer.loanOfferId, COUNT(lr)
        FROM LoanRequest lr
        GROUP BY lr.loanOffer.loanOfferId
    """)
    List<OfferRequestCount> countRequestsPerOffer();
    List<LoanRequest> findByLoanOfferAndStatus(
            LoanOffer loanOffer,
            LoanRequestStatus status
    );
}
