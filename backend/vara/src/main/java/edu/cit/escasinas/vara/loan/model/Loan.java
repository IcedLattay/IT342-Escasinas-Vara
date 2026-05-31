package edu.cit.escasinas.vara.loan.model;

import edu.cit.escasinas.vara.loan.enums.LoanStatus;
import edu.cit.escasinas.vara.user.model.User;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name="loans")
public class Loan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long loanId;

    // Foreign Keys ────────────────────────────────────────────────────────────────

    @OneToOne(optional = false)
    @JoinColumn(name = "interest_rate_id", nullable = false, unique = true)
    public InterestRate interestRate;

    @ManyToOne(optional = false)
    @JoinColumn(name = "lender_id", nullable = false)
    public User lender;

    @ManyToOne(optional = false)
    @JoinColumn(name = "borrower_id", nullable = false)
    public User borrower;

    // ─────────────────────────────────────────────────────────────────────────────

    @Column(name = "loan_amount")
    public BigDecimal loanAmount;

    @Column(name = "loan_term_in_months")
    public Integer loanTermInMonths;

    @Column(name = "installments_left")
    public Integer installmentsLeft;

    public LoanStatus status;

    @Column(name = "created_at", updatable = false)
    @CreationTimestamp
    public LocalDateTime createdAt;

    @Column(name = "updated_at")
    @UpdateTimestamp
    public LocalDateTime updatedAt;

    public Loan() {}

    @OneToMany(mappedBy = "loan")
    public List<LoanInstallment> loanInstallments = new ArrayList<>();

    @OneToMany(mappedBy = "loan")
    public List<LoanTransaction> loanTransactions = new ArrayList<>();
}
