package edu.cit.escasinas.vara.loan.service;

import edu.cit.escasinas.vara.loan.enums.LoanStatus;
import edu.cit.escasinas.vara.loan.model.Loan;
import edu.cit.escasinas.vara.loan.model.LoanRequest;
import edu.cit.escasinas.vara.loan.repository.LoanRepository;
import org.springframework.stereotype.Service;

@Service
public class LoanService {
    public LoanRepository loanRepository;

    public LoanService(LoanRepository loanRepository) {
        this.loanRepository = loanRepository;
    }

    public Loan createLoan(
            LoanRequest request,
            int installmentsCount
    ) {
        Loan loan = new Loan();
        loan.interestRate = request.interestRate;
        loan.lender = request.loanOffer.owner;
        loan.borrower = request.owner;
        loan.loanAmount = request.loanOffer.loanAmount;
        loan.loanTermInMonths = request.loanOffer.loanTermInMonths;
        loan.installmentsLeft = installmentsCount;
        loan.status = LoanStatus.ONGOING;

        return loanRepository.save(loan);
    }
}
