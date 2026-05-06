package edu.cit.escasinas.vara.loan.model;

import edu.cit.escasinas.vara.loan.enums.LoanRequestStatus;
import edu.cit.escasinas.vara.user.model.User;
import edu.cit.escasinas.vara.wallet.model.WalletTransaction;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name="loan_requests")
public class LoanRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long loanRequestId;

    // Foreign Keys ────────────────────────────────────────────────────────────────

    @ManyToOne(optional = false)
    @JoinColumn(name = "loan_offer_id", nullable = false)
    public LoanOffer loanOffer;

    @ManyToOne(optional = false)
    @JoinColumn(name = "owner_id", nullable = false)
    public User owner;

    @ManyToOne(optional = false)
    @JoinColumn(name = "interest_rate_id", nullable = false)
    public InterestRate interestRate;

    // ─────────────────────────────────────────────────────────────────────────────

    public String reason;

    public LoanRequestStatus status;

    @Column(name = "created_at", updatable = false)
    @CreationTimestamp
    public LocalDateTime createdAt;

    @Column(name = "updated_at")
    @UpdateTimestamp
    public LocalDateTime updatedAt;

    public LoanRequest() {}
}
