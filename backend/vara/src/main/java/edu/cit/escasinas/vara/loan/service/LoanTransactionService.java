package edu.cit.escasinas.vara.loan.service;

import edu.cit.escasinas.vara.loan.enums.LoanTransactionReason;
import edu.cit.escasinas.vara.loan.enums.TransactionDirection;
import edu.cit.escasinas.vara.loan.model.Loan;
import edu.cit.escasinas.vara.loan.model.LoanTransaction;
import edu.cit.escasinas.vara.loan.repository.LoanTransactionRepository;
import edu.cit.escasinas.vara.shared.util.ReferenceGenerator;
import edu.cit.escasinas.vara.user.model.User;
import edu.cit.escasinas.vara.wallet.enums.WalletTransactionStatus;
import edu.cit.escasinas.vara.wallet.model.WalletTransaction;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class LoanTransactionService {
    public LoanTransactionRepository loanTransactionRepository;

    public LoanTransactionService(LoanTransactionRepository loanTransactionRepository) {
        this.loanTransactionRepository = loanTransactionRepository;
    }

    public LoanTransaction createLoanTransaction(
            Loan loan,
            TransactionDirection direction,
            User owner,
            LoanTransactionReason reason,
            String referenceId,
            BigDecimal amount
    ) {
        LoanTransaction loanTransaction = new LoanTransaction();
        loanTransaction.amount = amount;
        loanTransaction.direction = direction;
        loanTransaction.loan = loan;
        loanTransaction.owner = owner;
        loanTransaction.reason = reason;
        loanTransaction.status = WalletTransactionStatus.PENDING;
        loanTransaction.referenceId = referenceId;

        return loanTransactionRepository.save(loanTransaction);
    }

    public String generateReferenceId() {
        String ref;

        do {
            ref = ReferenceGenerator.generateReference("PM");
        } while (loanTransactionRepository.existsByReferenceId(ref));

        return ref;
    }

    public void updateTransactionStatusToSuccessful(LoanTransaction loanTransaction) {
        loanTransaction.status = WalletTransactionStatus.SUCCESS;

        loanTransactionRepository.save(loanTransaction);
    }

    public List<LoanTransaction> retrieve3RecentLoanTransactions(User owner) {
        return loanTransactionRepository.findTop3ByOwnerOrderByCreatedAtDesc(owner);
    }
}
