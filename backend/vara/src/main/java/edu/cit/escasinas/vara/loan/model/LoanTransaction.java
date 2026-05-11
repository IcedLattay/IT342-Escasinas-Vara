package edu.cit.escasinas.vara.loan.model;

import edu.cit.escasinas.vara.loan.enums.LoanTransactionReason;
import edu.cit.escasinas.vara.loan.enums.TransactionDirection;
import edu.cit.escasinas.vara.user.model.User;
import edu.cit.escasinas.vara.wallet.enums.WalletTransactionStatus;
import edu.cit.escasinas.vara.wallet.enums.WalletTransactionType;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "loan_transactions")
public class LoanTransaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long loanTransactionId;

    // Foreign Keys ────────────────────────────────────────────────────────────────

    @ManyToOne(optional = false)
    @JoinColumn(name = "loan_id", nullable = false)
    public Loan loan;

    @ManyToOne(optional = false)
    @JoinColumn(name = "owner_id", nullable = false)
    public User owner;

    // ─────────────────────────────────────────────────────────────────────────────

    @Column(name = "reference_id")
    public String referenceId;

    public BigDecimal amount;

    public TransactionDirection direction;

    public LoanTransactionReason reason;

    public WalletTransactionStatus status;

    @Column(name = "created_at", updatable = false)
    @CreationTimestamp
    public LocalDateTime createdAt;
}
