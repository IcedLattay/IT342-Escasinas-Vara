package edu.cit.escasinas.vara.loan.model;

import edu.cit.escasinas.vara.loan.enums.RateInterval;
import edu.cit.escasinas.vara.user.model.User;
import edu.cit.escasinas.vara.wallet.model.Wallet;
import jakarta.persistence.*;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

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

    // ─────────────────────────────────────────────────────────────────────────────

    public RateInterval rateInterval;

    public BigDecimal rate;

    @Column(name = "maturity_value")
    public BigDecimal maturityValue;

    public InterestRate() {}

    @OneToMany(mappedBy = "interestRate")
    public List<LoanRequest> loanRequests = new ArrayList<>();

    @OneToOne(mappedBy = "interestRate")
    public Loan loan;
}
