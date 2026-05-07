package edu.cit.escasinas.vara.loan.repository;

import edu.cit.escasinas.vara.loan.enums.LoanOfferStatus;
import edu.cit.escasinas.vara.loan.model.LoanOffer;
import edu.cit.escasinas.vara.user.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LoanOfferRepository extends JpaRepository<LoanOffer, Long> {
    List<LoanOffer> findByOwnerAndStatusOrderByCreatedAtDesc(
            User owner,
            LoanOfferStatus status
    );
    @Query("""
        SELECT lo
        FROM LoanOffer lo
        WHERE lo.owner != :user
        AND lo.status = :status
        AND NOT EXISTS (
            SELECT lr
            FROM LoanRequest lr
            WHERE lr.loanOffer = lo
            AND lr.owner = :user
        )
    """)
    Page<LoanOffer> findAvailableLoanOffers(
            @Param("user") User user,
            @Param("status") LoanOfferStatus status,
            Pageable pageable
    );
    Page<LoanOffer> findByOwnerAndStatus(
            User owner,
            LoanOfferStatus status,
            Pageable pageable
    );
}
