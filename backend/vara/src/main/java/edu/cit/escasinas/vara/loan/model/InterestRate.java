package edu.cit.escasinas.vara.loan.model;

import edu.cit.escasinas.vara.loan.enums.RateInterval;
import edu.cit.escasinas.vara.user.model.User;
import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name="interest_rates")
public class InterestRate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long rateId;

    // Foreign Keys ────────────────────────────────────────────────────────────────

    @ManyToOne(optional = false)
    @JoinColumn(name = "loan_offer_id", nullable = false)
    public LoanOffer loanOffer;

    @OneToOne
    @JoinColumn(name = "loan_request_id", unique = true)
    public LoanRequest loanRequest;

    // ─────────────────────────────────────────────────────────────────────────────

    public RateInterval rateInterval;

    public BigDecimal rate;

    @Column(name = "maturity_value")
    public BigDecimal maturityValue;

    public InterestRate() {}
}
