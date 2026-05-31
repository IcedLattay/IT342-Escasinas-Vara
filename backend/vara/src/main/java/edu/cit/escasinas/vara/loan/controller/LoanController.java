package edu.cit.escasinas.vara.loan.controller;

import edu.cit.escasinas.vara.loan.dto.*;
import edu.cit.escasinas.vara.loan.enums.InstallmentStatus;
import edu.cit.escasinas.vara.loan.enums.LoanTransactionReason;
import edu.cit.escasinas.vara.loan.enums.TransactionDirection;
import edu.cit.escasinas.vara.loan.model.Loan;
import edu.cit.escasinas.vara.loan.model.LoanInstallment;
import edu.cit.escasinas.vara.loan.model.LoanTransaction;
import edu.cit.escasinas.vara.loan.service.LoanInstallmentService;
import edu.cit.escasinas.vara.loan.service.LoanService;
import edu.cit.escasinas.vara.loan.service.LoanTransactionService;
import edu.cit.escasinas.vara.shared.dto.ApiError;
import edu.cit.escasinas.vara.shared.dto.ApiResponse;
import edu.cit.escasinas.vara.user.model.User;
import edu.cit.escasinas.vara.user.service.UserService;
import edu.cit.escasinas.vara.wallet.model.Wallet;
import edu.cit.escasinas.vara.wallet.service.WalletService;
import jakarta.transaction.Transactional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.transaction.interceptor.TransactionAspectSupport;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("loans")
public class LoanController {
    LoanService loanService;
    UserService userService;
    LoanInstallmentService loanInstallmentService;
    LoanTransactionService loanTransactionService;
    WalletService walletService;

    public LoanController(
            LoanService loanService,
            UserService userService,
            LoanInstallmentService loanInstallmentService,
            LoanTransactionService loanTransactionService,
            WalletService walletService
    ) {
        this.loanService = loanService;
        this.userService = userService;
        this.loanInstallmentService = loanInstallmentService;
        this.loanTransactionService = loanTransactionService;
        this.walletService = walletService;
    }

    @GetMapping("/issued")
    public ResponseEntity<?> getIssuedLoans(
            @AuthenticationPrincipal String email,
            @PageableDefault(sort = "createdAt", direction = Sort.Direction.DESC)
            Pageable pageable
    ) {
        try {
            User owner = userService.getCurrentUser(email);

            Page<Loan> loanPage =
                    loanService.getIssuedLoans(owner, pageable);

            List<Loan> loans = loanPage.getContent();

            List<LoanInstallmentCount> unpaidLoanInstallmentsCounts =
                    loanInstallmentService.getLoanInstallmentsCountPerLoan(loans);

            List<CurrentInstallmentDueDate> currentInstallmentDueDates =
                    loanInstallmentService.getCurrentInstallmentDueDatesPerLoan(loans);

            Map<Long, Long> unpaidCountByLoanId =
                    unpaidLoanInstallmentsCounts.stream()
                            .collect(Collectors.toMap(
                                    LoanInstallmentCount::loanId,
                                    LoanInstallmentCount::unpaidInstallmentsCount
                            ));

            Map<Long, LocalDateTime> currentDueDateByLoanId =
                    currentInstallmentDueDates.stream()
                            .collect(Collectors.toMap(
                                    CurrentInstallmentDueDate::loanId,
                                    CurrentInstallmentDueDate::dueAt
                            ));

            List<Map<String, Object>> filteredLoans = loanPage.getContent()
                    .stream()
                    .map(loan -> {

                        long unpaidInstallmentsCount =
                                unpaidCountByLoanId.getOrDefault(
                                        loan.loanId,
                                        0L
                                );

                        LocalDateTime currentDueAt =
                                currentDueDateByLoanId.get(loan.loanId);

                        DateTimeFormatter fullMonthDateFormatter =
                                DateTimeFormatter.ofPattern("MMMM d, yyyy");

                        String currentInstallmentDueAt =
                                currentDueAt != null
                                        ? currentDueAt.format(fullMonthDateFormatter)
                                        : null;

                        return Map.<String, Object>of(
                                "id", loan.loanId,
                                "loanAmount", loan.loanAmount,
                                "loanTerm", loan.loanTermInMonths,
                                "unpaidInstallmentsCount", unpaidInstallmentsCount,
                                "borrower", Map.of(
                                        "firstname", loan.borrower.firstname,
                                        "lastname", loan.borrower.lastname,
                                        "photoUrl", loan.borrower.profilePhotoUrl
                                ),
                                "currentInstallmentDueAt", currentInstallmentDueAt
                        );
                    })
                    .toList();

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "issuedLoans", filteredLoans,
                            "currentPage", loanPage.getNumber(),
                            "hasMore", loanPage.hasNext()
                    ),
                    null,
                    java.time.Instant.now().toString()
            );

            return ResponseEntity.ok(res);
        } catch (Exception e) {
            ApiResponse res = new ApiResponse(
                    false,
                    null,
                    new ApiError(
                            "DB-001",
                            "Resource not found",
                            e.getMessage()
                    ),
                    java.time.Instant.now().toString()
            );

            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(res);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getLoan(@PathVariable Long id) {
        try {
            Loan loan = loanService.getLoan(id);

            List<LoanInstallment> loanInstallments = loanInstallmentService.getLoanInstallments(loan);


            DateTimeFormatter fullMonthDateFormatter =
                    DateTimeFormatter.ofPattern("MMMM d, yyyy");

            List<Map<String, Object>> mappedInstallments = loanInstallments.stream()
                    .sorted(
                            Comparator
                                    .comparingInt(
                                            (LoanInstallment installment) ->
                                                    installment.status == InstallmentStatus.PAID ? 1 : 0
                                    )
                                    .thenComparing(
                                            installment -> installment.installmentNumber
                                    )
                    )
                    .map(installment -> {

                        return Map.<String, Object>of(
                                "installmentNumber", installment.installmentNumber,
                                "dueAt", installment.dueAt.format(fullMonthDateFormatter),
                                "installmentAmount", installment.amount.toString(),
                                "remainingAmount", installment.remainingAmount.toString(),
                                "status", installment.status.toString().toLowerCase()
                        );

                    })
                    .toList();

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "loan", Map.of(
                                    "loanAmount", loan.loanAmount.toString(),
                                    "loanTerm", loan.loanTermInMonths,
                                    "installmentPlan", Map.of(
                                            "rateInterval", loan.interestRate.rateInterval.getDisplayName(),
                                            "value", loan.interestRate.rate.toString()
                                    ),
                                    "startedAt", loan.createdAt.format(fullMonthDateFormatter),
                                    "endsAt", loan.createdAt.plusMonths(loan.loanTermInMonths).format(fullMonthDateFormatter),
                                    "installments", mappedInstallments
                            )
                    ),
                    null,
                    java.time.Instant.now().toString()
            );

            return ResponseEntity.ok(res);
        } catch (Exception e) {
            ApiResponse res = new ApiResponse(
                    false,
                    null,
                    new ApiError(
                            "DB-001",
                            "Resource not found",
                            e.getMessage()
                    ),
                    java.time.Instant.now().toString()
            );

            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(res);
        }
    }

    @GetMapping("/me")
    public ResponseEntity<?> getMyLoans(
            @AuthenticationPrincipal String email,
            @PageableDefault(sort = "createdAt", direction = Sort.Direction.DESC)
            Pageable pageable
    ) {
        try {
            User owner = userService.getCurrentUser(email);

            Page<Loan> loanPage =
                    loanService.getMyLoans(owner, pageable);

            List<Loan> loans = loanPage.getContent();

            List<LoanInstallmentCount> unpaidLoanInstallmentsCounts =
                    loanInstallmentService.getLoanInstallmentsCountPerLoan(loans);

            List<CurrentInstallmentDueDate> currentInstallmentDueDates =
                    loanInstallmentService.getCurrentInstallmentDueDatesPerLoan(loans);

            List<CurrentInstallmentRemainingAmount> currentInstallmentRemainingAmounts =
                    loanInstallmentService.getCurrentInstallmentRemainingAmountsPerLoan(loans);

            Map<Long, Long> unpaidCountByLoanId =
                    unpaidLoanInstallmentsCounts.stream()
                            .collect(Collectors.toMap(
                                    LoanInstallmentCount::loanId,
                                    LoanInstallmentCount::unpaidInstallmentsCount
                            ));

            Map<Long, LocalDateTime> currentDueDateByLoanId =
                    currentInstallmentDueDates.stream()
                            .collect(Collectors.toMap(
                                    CurrentInstallmentDueDate::loanId,
                                    CurrentInstallmentDueDate::dueAt
                            ));

            Map<Long, BigDecimal> currentRemainingAmountByLoanId =
                    currentInstallmentRemainingAmounts.stream()
                            .collect(Collectors.toMap(
                                    CurrentInstallmentRemainingAmount::loanId,
                                    CurrentInstallmentRemainingAmount::remainingAmount
                            ));

            List<Map<String, Object>> filteredLoans = loanPage.getContent()
                    .stream()
                    .map(loan -> {

                        long unpaidInstallmentsCount =
                                unpaidCountByLoanId.getOrDefault(
                                        loan.loanId,
                                        0L
                                );

                        LocalDateTime currentDueAt =
                                currentDueDateByLoanId.get(loan.loanId);

                        DateTimeFormatter fullMonthDateFormatter =
                                DateTimeFormatter.ofPattern("MMMM d, yyyy");

                        String currentInstallmentDueAt =
                                currentDueAt != null
                                        ? currentDueAt.format(fullMonthDateFormatter)
                                        : null;

                        BigDecimal currentRemainingAmount =
                                currentRemainingAmountByLoanId.get(loan.loanId);

                        return Map.<String, Object>of(
                                "id", loan.loanId,
                                "loanAmount", loan.loanAmount,
                                "loanTerm", loan.loanTermInMonths,
                                "unpaidInstallmentsCount", unpaidInstallmentsCount,
                                "currentInstallmentDueAt", currentInstallmentDueAt,
                                "currentInstallmentRemainingAmount", currentRemainingAmount.toString()
                        );
                    })
                    .toList();

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "myLoans", filteredLoans,
                            "currentPage", loanPage.getNumber(),
                            "hasMore", loanPage.hasNext()
                    ),
                    null,
                    java.time.Instant.now().toString()
            );

            return ResponseEntity.ok(res);
        } catch (Exception e) {
            ApiResponse res = new ApiResponse(
                    false,
                    null,
                    new ApiError(
                            "DB-001",
                            "Resource not found",
                            e.getMessage()
                    ),
                    java.time.Instant.now().toString()
            );

            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(res);
        }
    }

    @Transactional
    @PostMapping("/pay-installment/{id}")
    public ResponseEntity<?> payInstallment(
            @PathVariable Long id,
            @RequestBody PaymentRequest request
    ) {
        try {

            // =========================================================
            // 1. FETCH LOAN + CURRENT INSTALLMENT
            // =========================================================

            Loan loan = loanService.getLoan(id);

            LoanInstallment loanInstallment =
                    loanInstallmentService.getCurrentInstallment(loan);


            // =========================================================
            // 2. APPLY INSTALLMENT PAYMENT
            // =========================================================

            loanInstallmentService.payInstallment(
                    loanInstallment,
                    request.amount
            );


            // =========================================================
            // 3. GENERATE SHARED PAYMENT REFERENCE ID
            // =========================================================

            String referenceId =
                    loanTransactionService.generateReferenceId();


            // =========================================================
            // 4. CREATE BORROWER TRANSACTION RECORD
            // =========================================================

            LoanTransaction loanTransactionForBorrower =
                    loanTransactionService.createLoanTransaction(
                            loan,
                            TransactionDirection.DEBIT,
                            loan.borrower,
                            LoanTransactionReason.PAYMENT,
                            referenceId,
                            request.amount
                    );


            // =========================================================
            // 5. CREATE LENDER TRANSACTION RECORD
            // =========================================================

            LoanTransaction loanTransactionForLender = loanTransactionService.createLoanTransaction(
                    loan,
                    TransactionDirection.CREDIT,
                    loan.lender,
                    LoanTransactionReason.PAYMENT,
                    referenceId,
                    request.amount
            );


            // =========================================================
            // 6. FETCH BOTH WALLETS
            // =========================================================

            Wallet borrowerWallet =
                    walletService.getWallet(loan.borrower);

            Wallet lenderWallet =
                    walletService.getWallet(loan.lender);


            // =========================================================
            // 7. TRANSFER FUNDS
            // =========================================================

            walletService.deductWalletBalance(
                    borrowerWallet,
                    request.amount
            );

            walletService.addToWalletBalance(
                    lenderWallet,
                    request.amount
            );


            // =========================================================
            // 8. SET TRANSACTIONS AS SUCCESSFUL
            // =========================================================

            loanTransactionService.updateTransactionStatusToSuccessful(loanTransactionForBorrower);
            loanTransactionService.updateTransactionStatusToSuccessful(loanTransactionForLender);


            // =========================================================
            // 9. FETCH UPDATED INSTALLMENTS
            // =========================================================

            List<LoanInstallment> updatedLoanInstallments =
                    loanInstallmentService.getLoanInstallments(loan);


            // =========================================================
            // 10. DATE FORMATTERS FOR RESPONSE
            // =========================================================

            DateTimeFormatter fullMonthDateFormatter =
                    DateTimeFormatter.ofPattern("MMMM d, yyyy");

            DateTimeFormatter shortMonthDateFormatter =
                    DateTimeFormatter.ofPattern("d MMM yyyy");


            // =========================================================
            // 11. SORT + MAP INSTALLMENTS FOR FRONTEND
            // =========================================================

            List<Map<String, Object>> mappedInstallments =
                    updatedLoanInstallments.stream()
                            .sorted(
                                    Comparator
                                            .comparingInt(
                                                    (LoanInstallment installment) ->
                                                            installment.status == InstallmentStatus.PAID ? 1 : 0
                                            )
                                            .thenComparing(
                                                    installment -> installment.installmentNumber
                                            )
                            )
                            .map(installment -> {

                                return Map.<String, Object>of(
                                        "installmentNumber", installment.installmentNumber,
                                        "dueAt", installment.dueAt.format(fullMonthDateFormatter),
                                        "installmentAmount", installment.amount.toString(),
                                        "remainingAmount", installment.remainingAmount.toString(),
                                        "status", installment.status.toString().toLowerCase()
                                );

                            })
                            .toList();


            // =========================================================
            // 12. CHECK IF LOAN IS FULLY PAID
            // =========================================================

            boolean loanIsFullyPaid =
                    updatedLoanInstallments.stream()
                            .allMatch(
                                    i -> i.status == InstallmentStatus.PAID
                            );


            // =========================================================
            // 13. CLOSE LOAN IF ALL INSTALLMENTS ARE PAID
            // =========================================================

            if (loanIsFullyPaid) {
                loanService.updateLoanStatusToClosed(loan);
            }


            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "loan", Map.of(
                                    "loanAmount", loan.loanAmount.toString(),
                                    "loanTerm", loan.loanTermInMonths,

                                    "installmentPlan", Map.of(
                                            "rateInterval",
                                            loan.interestRate.rateInterval.getDisplayName(),

                                            "value",
                                            loan.interestRate.rate.toString()
                                    ),

                                    "startedAt",
                                    loan.createdAt.format(fullMonthDateFormatter),

                                    "endsAt",
                                    loan.createdAt
                                            .plusMonths(loan.loanTermInMonths)
                                            .format(fullMonthDateFormatter),

                                    "installments",
                                    mappedInstallments,

                                    "status",
                                    loan.status.toString()
                            ),

                            "transaction", Map.of(
                                    "type",
                                    LoanTransactionReason.PAYMENT.getDisplayName(),

                                    "accountName",
                                    loan.lender.firstname + " "
                                            + loan.lender.lastname,

                                    "amount",
                                    loanTransactionForBorrower.amount.toString(),

                                    "transactionId",
                                    loanTransactionForBorrower.referenceId,

                                    "createdAt",
                                    loanTransactionForBorrower.createdAt
                                            .format(shortMonthDateFormatter)
                            )
                    ),
                    null,
                    java.time.Instant.now().toString()
            );

            return ResponseEntity.ok(res);
        } catch (ResponseStatusException e) {

            TransactionAspectSupport
                    .currentTransactionStatus()
                    .setRollbackOnly();

            ApiResponse res = new ApiResponse(
                    false,
                    null,
                    new ApiError(
                            "REQ-001",
                            e.getReason(),
                            e.getMessage()
                    ),
                    java.time.Instant.now().toString()
            );

            return ResponseEntity
                    .status(e.getStatusCode())
                    .body(res);
        }
    }
}