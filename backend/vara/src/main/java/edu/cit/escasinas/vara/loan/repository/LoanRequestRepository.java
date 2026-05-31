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
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LoanRequestRepository extends JpaRepository<LoanRequest, Long> {
    Page<LoanRequest> findByOwnerAndStatus(
            User owner,
            LoanRequestStatus status,
            Pageable pageable
    );
    long countByLoanOfferAndStatus(
            LoanOffer loanOffer,
            LoanRequestStatus status
    );
    @Query("""
        SELECT lr.loanOffer.loanOfferId, COUNT(lr)
        FROM LoanRequest lr
        WHERE lr.status = :status
        GROUP BY lr.loanOffer.loanOfferId
    """)
    List<OfferRequestCount> countRequestsPerOfferByStatus(
            @Param("status") LoanRequestStatus status
    );
    List<LoanRequest> findByLoanOfferAndStatus(
            LoanOffer loanOffer,
            LoanRequestStatus status
    );
}
