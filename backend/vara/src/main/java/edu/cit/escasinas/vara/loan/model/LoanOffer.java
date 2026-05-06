package edu.cit.escasinas.vara.loan.model;

import edu.cit.escasinas.vara.loan.enums.LoanOfferStatus;
import edu.cit.escasinas.vara.user.model.User;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name="loan_offers")
public class LoanOffer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long loanOfferId;

    // Foreign Keys ────────────────────────────────────────────────────────────────

    @ManyToOne(optional = false)
    @JoinColumn(name = "owner_id", nullable = false)
    public User owner;

    // ─────────────────────────────────────────────────────────────────────────────

    @Column(name = "loan_amount")
    public BigDecimal loanAmount;

    @Column(name = "loan_term_in_months")
    public Integer loanTermInMonths;

    public LoanOfferStatus status;

    @Column(name = "created_at", updatable = false)
    @CreationTimestamp
    public LocalDateTime createdAt;

    @Column(name = "updated_at")
    @UpdateTimestamp
    public LocalDateTime updatedAt;

    public LoanOffer() {}

    @OneToMany(mappedBy = "loanOffer")
    public List<InterestRate> interestRates = new ArrayList<>();

    @OneToMany(mappedBy = "loanOffer")
    public List<LoanRequest> loanRequests = new ArrayList<>();
}
