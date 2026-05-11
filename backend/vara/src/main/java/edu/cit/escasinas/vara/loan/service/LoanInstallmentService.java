package edu.cit.escasinas.vara.loan.service;

import edu.cit.escasinas.vara.loan.dto.CurrentInstallmentDueDate;
import edu.cit.escasinas.vara.loan.dto.CurrentInstallmentRemainingAmount;
import edu.cit.escasinas.vara.loan.dto.LoanInstallmentCount;
import edu.cit.escasinas.vara.loan.enums.InstallmentStatus;
import edu.cit.escasinas.vara.loan.enums.LoanStatus;
import edu.cit.escasinas.vara.loan.enums.RateInterval;
import edu.cit.escasinas.vara.loan.model.InterestRate;
import edu.cit.escasinas.vara.loan.model.Loan;
import edu.cit.escasinas.vara.loan.model.LoanInstallment;
import edu.cit.escasinas.vara.loan.repository.LoanInstallmentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class LoanInstallmentService {
    LoanInstallmentRepository loanInstallmentRepository;

    public LoanInstallmentService(LoanInstallmentRepository loanInstallmentRepository) {
        this.loanInstallmentRepository = loanInstallmentRepository;
    }

    public List<LoanInstallment> createLoanInstallments(
            Loan loan,
            InterestRate interestRate,
            int installmentsCount
    ) {

        BigDecimal installmentAmount = interestRate.maturityValue.divide(
                BigDecimal.valueOf(installmentsCount),
                2,
                RoundingMode.HALF_UP
        );

        int intervalMonths =
                interestRate.rateInterval == RateInterval.MONTHLY ? 1 :
                        interestRate.rateInterval == RateInterval.QUARTERLY ? 3 :
                                12;

        List<LoanInstallment> installments = new ArrayList<>();
        LocalDateTime startDate = loan.createdAt;

        for (int i = 1; i <= installmentsCount; i++) {
            LoanInstallment installment = new LoanInstallment();

            installment.loan = loan;
            installment.installmentNumber = i;
            installment.amount = installmentAmount;
            installment.remainingAmount = installmentAmount;
            installment.status = InstallmentStatus.PENDING;

            int monthsUntilDue =
                    Math.min(
                            intervalMonths * i,
                            loan.loanTermInMonths
                    );
            installment.dueAt =
                    startDate.plusMonths(monthsUntilDue);

            installments.add(installment);
        }

        return loanInstallmentRepository.saveAll(installments);
    }

    public List<LoanInstallmentCount> getLoanInstallmentsCountPerLoan(List<Loan> loans) {
        if (loans.isEmpty()) {
            return List.of();
        }

        return loanInstallmentRepository.countUnpaidInstallmentsPerLoan(
                loans,
                InstallmentStatus.PAID
        );
    }

    public List<CurrentInstallmentDueDate> getCurrentInstallmentDueDatesPerLoan(
            List<Loan> loans
    ) {
        if (loans.isEmpty()) {
            return List.of();
        }

        return loanInstallmentRepository.findCurrentInstallmentDueDatesPerLoan(
                loans,
                InstallmentStatus.PAID
        );
    }

    public List<LoanInstallment> getLoanInstallments(Loan loan) {
        return loanInstallmentRepository.findByLoan(loan);
    }

    public List<CurrentInstallmentRemainingAmount> getCurrentInstallmentRemainingAmountsPerLoan(
            List<Loan> loans
    ) {
        if (loans.isEmpty()) {
            return List.of();
        }

        return loanInstallmentRepository.findCurrentInstallmentRemainingAmountsPerLoan(
                loans,
                InstallmentStatus.PAID
        );
    }

    public LoanInstallment getCurrentInstallment(Loan loan) {
        return loanInstallmentRepository.findFirstByLoanAndStatusNotOrderByInstallmentNumberAsc(
                loan,
                InstallmentStatus.PAID
        )
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Loan installment not found."));
    }

    public void payInstallment(
            LoanInstallment loanInstallment,
            BigDecimal amount
    ) {
        int comparison = amount.compareTo(loanInstallment.remainingAmount);

        if (comparison > 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Payment exceeds the remaining amount."
            );
        }

        if (comparison == 0) {
            loanInstallment.remainingAmount = BigDecimal.ZERO;
            loanInstallment.status = InstallmentStatus.PAID;
        } else {
            loanInstallment.remainingAmount =
                    loanInstallment.remainingAmount.subtract(amount);
        }

        loanInstallmentRepository.save(loanInstallment);
    }
}
