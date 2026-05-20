package edu.cit.escasinas.vara.loan.service;

import edu.cit.escasinas.vara.loan.enums.LoanStatus;
import edu.cit.escasinas.vara.loan.model.Loan;
import edu.cit.escasinas.vara.loan.model.LoanRequest;
import edu.cit.escasinas.vara.loan.repository.LoanRepository;
import edu.cit.escasinas.vara.user.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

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

    public Page<Loan> getIssuedLoans(
            User lender,
            Pageable pageable
    ) {
        return loanRepository.findByLenderAndStatus(
                lender,
                LoanStatus.ONGOING,
                pageable
        );
    }

    public Loan getLoan(Long id) {
        return loanRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Loan not found."));
    }

    public Page<Loan> getMyLoans(
            User borrower,
            Pageable pageable
    ) {
        return loanRepository.findByBorrowerAndStatus(
                borrower,
                LoanStatus.ONGOING,
                pageable
        );
    }

    public void updateLoanStatusToClosed(Loan loan) {
        loan.status = LoanStatus.CLOSED;

        loanRepository.save(loan);
    }

    public Optional<Loan> getOngoingLoanBetweenUsers(
            User lender,
            User borrower
    ) {
        return loanRepository.findOngoingLoanBetweenUsers(
                lender,
                borrower,
                LoanStatus.ONGOING
        );
    }
}
