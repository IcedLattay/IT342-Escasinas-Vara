package edu.cit.escasinas.vara.loan.model;

import edu.cit.escasinas.vara.loan.enums.InstallmentStatus;
import edu.cit.escasinas.vara.user.model.User;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "loan_installments")
public class LoanInstallment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long loanInstallmentId;

    // Foreign Keys ────────────────────────────────────────────────────────────────

    @ManyToOne(optional = false)
    @JoinColumn(name = "loan_id", nullable = false)
    public Loan loan;

    // ─────────────────────────────────────────────────────────────────────────────

    @Column(name = "installment_number")
    public Integer installmentNumber;

    public BigDecimal amount;

    @Column(name = "due_at")
    public LocalDateTime dueAt;

    public InstallmentStatus status;

    @Column(name = "remaining_amount")
    public BigDecimal remainingAmount;

    @Column(name = "created_at", updatable = false)
    @CreationTimestamp
    public LocalDateTime createdAt;

    @Column(name = "updated_at")
    @UpdateTimestamp
    public LocalDateTime updatedAt;

    public LoanInstallment() {}
}
