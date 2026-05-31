package edu.cit.escasinas.vara.loan.repository;

import edu.cit.escasinas.vara.loan.dto.CurrentInstallmentDueDate;
import edu.cit.escasinas.vara.loan.dto.CurrentInstallmentRemainingAmount;
import edu.cit.escasinas.vara.loan.dto.LoanInstallmentCount;
import edu.cit.escasinas.vara.loan.enums.InstallmentStatus;
import edu.cit.escasinas.vara.loan.enums.LoanStatus;
import edu.cit.escasinas.vara.loan.model.Loan;
import edu.cit.escasinas.vara.loan.model.LoanInstallment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LoanInstallmentRepository extends JpaRepository<LoanInstallment, Long> {
    @Query("""
        SELECT li.loan.loanId, COUNT(li)
        FROM LoanInstallment li
        WHERE li.loan IN :loans
        AND li.status <> :paidStatus
        GROUP BY li.loan.loanId
    """)
    List<LoanInstallmentCount> countUnpaidInstallmentsPerLoan(
            @Param("loans") List<Loan> loans,
            @Param("paidStatus") InstallmentStatus paidStatus
    );

    @Query("""
        SELECT new edu.cit.escasinas.vara.loan.dto.CurrentInstallmentDueDate(
            li.loan.loanId,
            MIN(li.dueAt)
        )
        FROM LoanInstallment li
        WHERE li.loan IN :loans
        AND li.status <> :paidStatus
        GROUP BY li.loan.loanId
    """)
    List<CurrentInstallmentDueDate> findCurrentInstallmentDueDatesPerLoan(
            @Param("loans") List<Loan> loans,
            @Param("paidStatus") InstallmentStatus paidStatus
    );

    List<LoanInstallment> findByLoan(Loan loan);

    @Query("""
        SELECT new edu.cit.escasinas.vara.loan.dto.CurrentInstallmentRemainingAmount(
            li.loan.loanId,
            li.remainingAmount
        )
        FROM LoanInstallment li
            WHERE li.loan IN :loans
            AND li.status <> :paidStatus
            AND li.dueAt = (
                SELECT MIN(li2.dueAt)
                FROM LoanInstallment li2
                WHERE li2.loan = li.loan
                AND li2.status <> :paidStatus
            )
    """)
    List<CurrentInstallmentRemainingAmount> findCurrentInstallmentRemainingAmountsPerLoan(
            @Param("loans") List<Loan> loans,
            @Param("paidStatus") InstallmentStatus paidStatus
    );

    Optional<LoanInstallment> findFirstByLoanAndStatusNotOrderByInstallmentNumberAsc(
            Loan loan,
            InstallmentStatus status
    );
}
