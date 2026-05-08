package edu.cit.escasinas.vara.loan.service;

import edu.cit.escasinas.vara.loan.enums.LoanTransactionReason;
import edu.cit.escasinas.vara.loan.enums.TransactionDirection;
import edu.cit.escasinas.vara.loan.model.Loan;
import edu.cit.escasinas.vara.loan.model.LoanTransaction;
import edu.cit.escasinas.vara.loan.repository.LoanTransactionRepository;
import edu.cit.escasinas.vara.user.model.User;
import edu.cit.escasinas.vara.wallet.enums.WalletTransactionStatus;
import org.springframework.stereotype.Service;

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
            LoanTransactionReason reason
    ) {
        LoanTransaction loanTransaction = new LoanTransaction();
        loanTransaction.amount = loan.loanAmount;
        loanTransaction.direction = direction;
        loanTransaction.loan = loan;
        loanTransaction.owner = owner;
        loanTransaction.reason = reason;
        loanTransaction.status = WalletTransactionStatus.PENDING;

        return loanTransactionRepository.save(loanTransaction);
    }
}
