package edu.cit.escasinas.vara.loan.repository;

import edu.cit.escasinas.vara.loan.enums.LoanOfferStatus;
import edu.cit.escasinas.vara.loan.model.LoanOffer;
import edu.cit.escasinas.vara.user.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LoanOfferRepository extends JpaRepository<LoanOffer, Long> {
    List<LoanOffer> findByOwnerAndStatusOrderByCreatedAtDesc(
            User owner,
            LoanOfferStatus status
    );
    Page<LoanOffer> findByOwnerNotAndStatus(
            User owner,
            LoanOfferStatus status,
            Pageable pageable
    );
}
