package edu.cit.escasinas.vara.admin.controller;

import edu.cit.escasinas.vara.loan.dto.InstallmentPreview;
import edu.cit.escasinas.vara.loan.dto.PaymentRequest;
import edu.cit.escasinas.vara.loan.enums.InstallmentStatus;
import edu.cit.escasinas.vara.loan.model.Loan;
import edu.cit.escasinas.vara.loan.model.LoanInstallment;
import edu.cit.escasinas.vara.loan.service.LoanInstallmentService;
import edu.cit.escasinas.vara.loan.service.LoanService;
import edu.cit.escasinas.vara.shared.dto.ApiError;
import edu.cit.escasinas.vara.shared.dto.ApiResponse;
import edu.cit.escasinas.vara.user.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.interceptor.TransactionAspectSupport;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.format.DateTimeFormatter;
import java.util.Comparator;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/admin")
public class AdminController {

    public UserService userService;
    public LoanService loanService;
    public LoanInstallmentService loanInstallmentService;

    public AdminController(
            UserService userService,
            LoanService loanService,
            LoanInstallmentService loanInstallmentService
    ) {
        this.userService = userService;
        this.loanService = loanService;
        this.loanInstallmentService = loanInstallmentService;
    }

    @PostMapping("/backfill-wallets")
    public ResponseEntity<String> backfillWallets() {
        userService.backfillWallets();
        return ResponseEntity.ok("Wallet backfill complete");
    }


    @PostMapping("/pay/{id}")
    public ResponseEntity<?> pay(
            @PathVariable Long id,
            @RequestBody PaymentRequest request
    ) {
        try {
            Loan loan = loanService.getLoan(id);

            List<InstallmentPreview> previewInstallments =
                    loanInstallmentService.getLoanInstallments(loan)
                            .stream()
                            .map(installment -> {

                                InstallmentPreview preview =
                                        new InstallmentPreview();

                                preview.installmentNumber =
                                        installment.installmentNumber;

                                preview.dueAt =
                                        installment.dueAt;

                                preview.installmentAmount =
                                        installment.amount;

                                preview.remainingAmount =
                                        installment.remainingAmount;

                                preview.status =
                                        installment.status;

                                return preview;
                            })
                            .toList();

            InstallmentPreview currentInstallment =
                    previewInstallments.stream()
                            .filter(i -> i.status != InstallmentStatus.PAID)
                            .findFirst()
                            .orElseThrow();

            if (request.amount.compareTo(currentInstallment.remainingAmount) > 0) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Payment exceeds remaining amount."
                );
            }

            if (request.amount.compareTo(currentInstallment.remainingAmount) == 0) {

                currentInstallment.remainingAmount = BigDecimal.ZERO;
                currentInstallment.status = InstallmentStatus.PAID;

            } else {

                currentInstallment.remainingAmount =
                        currentInstallment.remainingAmount
                                .subtract(request.amount);
            }

            DateTimeFormatter fullMonthDateFormatter =
                    DateTimeFormatter.ofPattern("MMMM d, yyyy");

            List<Map<String, Object>> sortedInstallments =
                    previewInstallments.stream()
                            .sorted(
                                    Comparator
                                            .comparingInt(
                                                    (InstallmentPreview installment) ->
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
                                        "installmentAmount", installment.installmentAmount.toString(),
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
                                    "installments", sortedInstallments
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
