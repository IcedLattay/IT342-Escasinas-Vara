package edu.cit.escasinas.vara.loan.controller;

import edu.cit.escasinas.vara.loan.dto.LoanRequestCreationRequest;
import edu.cit.escasinas.vara.loan.dto.LoanRequestUpdateRequest;
import edu.cit.escasinas.vara.loan.enums.InstallmentStatus;
import edu.cit.escasinas.vara.loan.enums.LoanTransactionReason;
import edu.cit.escasinas.vara.loan.enums.RateInterval;
import edu.cit.escasinas.vara.loan.enums.TransactionDirection;
import edu.cit.escasinas.vara.loan.model.*;
import edu.cit.escasinas.vara.loan.service.*;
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

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.format.DateTimeFormatter;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

@RestController
@RequestMapping("/loan-requests")
public class LoanRequestController {
    public LoanRequestService loanRequestService;
    public LoanOfferService loanOfferService;
    public UserService userService;
    public InterestRateService interestRateService;
    public LoanService loanService;
    public LoanInstallmentService loanInstallmentService;
    public LoanTransactionService loanTransactionService;
    public WalletService walletService;

    public LoanRequestController(
            LoanRequestService loanRequestService,
            LoanOfferService loanOfferService,
            UserService userService,
            InterestRateService interestRateService,
            LoanService loanService,
            LoanInstallmentService loanInstallmentService,
            LoanTransactionService loanTransactionService,
            WalletService walletService
    ) {
        this.loanOfferService = loanOfferService;
        this.loanRequestService = loanRequestService;
        this.userService = userService;
        this.interestRateService = interestRateService;
        this.loanService = loanService;
        this.loanInstallmentService = loanInstallmentService;
        this.loanTransactionService = loanTransactionService;
        this.walletService = walletService;
    }

    @PostMapping("/create")
    public ResponseEntity<?> createLoanRequest(
            @AuthenticationPrincipal String email,
            @RequestBody LoanRequestCreationRequest request
            ) {
        try {
            User owner = userService.getCurrentUser(email);
            LoanOffer loanOffer = loanOfferService.retrieveLoanOffer(request.loanOfferId);
            InterestRate interestRate = interestRateService.retrieveInterestRate(request.interestRateId);

            LoanRequest newLoanRequest = loanRequestService.createLoanRequest(
                    owner,
                    loanOffer,
                    interestRate,
                    request
            );

            List<InterestRate> rates = interestRateService.retrieveInterestRates(loanOffer);

            List<Map<String, Object>> mappedRates = rates.stream()
                    .map(rate -> {

                        int intervalMonths =
                                rate.rateInterval == RateInterval.MONTHLY ? 1 :
                                        rate.rateInterval == RateInterval.QUARTERLY ? 3 :
                                                12;

                        int installmentsCount =
                                (loanOffer.loanTermInMonths + intervalMonths - 1) / intervalMonths;

                        BigDecimal rateAsDecimal =
                                rate.rate.divide(BigDecimal.valueOf(100), 6, RoundingMode.HALF_UP);

                        BigDecimal baseInstallmentAmount =
                                loanOffer.loanAmount.divide(
                                        BigDecimal.valueOf(installmentsCount),
                                        2,
                                        RoundingMode.HALF_UP
                                );

                        BigDecimal installmentAmount =
                                baseInstallmentAmount.add(
                                        baseInstallmentAmount.multiply(rateAsDecimal)
                                );

                        BigDecimal maturityValue =
                                installmentAmount.multiply(BigDecimal.valueOf(installmentsCount));

                        return Map.<String, Object>of(
                                "id", rate.rateId,
                                "rateInterval", rate.rateInterval.getDisplayName(),
                                "value", rate.rate.toString(),
                                "installmentAmount", installmentAmount.toString(),
                                "installmentsCount", installmentsCount,
                                "maturityValue", maturityValue.toString()
                        );
                    })
                    .toList();

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "loanRequest", Map.of(
                                    "id", newLoanRequest.loanRequestId,
                                    "offerOwner", Map.of(
                                            "firstname", loanOffer.owner.firstname,
                                            "lastname", loanOffer.owner.lastname
                                    ),
                                    "requestOwner", Map.of(
                                            "firstname", owner.firstname,
                                            "lastname", owner.lastname,
                                            "photoUrl", owner.profilePhotoUrl
                                    ),
                                    "loanAmount", loanOffer.loanAmount.toString(),
                                    "loanTerm", loanOffer.loanTermInMonths,
                                    "installmentPlanId", interestRate.rateId,
                                    "installmentPlans", mappedRates,
                                    "reason", newLoanRequest.reason,
                                    "status", newLoanRequest.status.getDisplayName().toLowerCase()
                            )
                    ),
                    null,
                    java.time.Instant.now().toString()
            );

            return ResponseEntity.status(HttpStatus.CREATED).body(res);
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

    @PostMapping("/update")
    public ResponseEntity<?> updateLoanRequest(@RequestBody LoanRequestUpdateRequest request) {
        try {
            LoanRequest loanRequest = loanRequestService.getLoanRequest(request.loanRequestId);
            InterestRate interestRate = interestRateService.retrieveInterestRate(request.interestRateId);

            LoanRequest updatedLoanRequest = loanRequestService.updateLoanRequest(
                    loanRequest,
                    interestRate,
                    request.reason
            );

            LoanOffer loanOffer = updatedLoanRequest.loanOffer;

            List<InterestRate> rates = interestRateService.retrieveInterestRates(loanOffer);

            List<Map<String, Object>> mappedRates = rates.stream()
                    .map(rate -> {

                        int intervalMonths =
                                rate.rateInterval == RateInterval.MONTHLY ? 1 :
                                        rate.rateInterval == RateInterval.QUARTERLY ? 3 :
                                                12;

                        int installmentsCount =
                                (loanOffer.loanTermInMonths + intervalMonths - 1) / intervalMonths;

                        BigDecimal rateAsDecimal =
                                rate.rate.divide(BigDecimal.valueOf(100), 6, RoundingMode.HALF_UP);

                        BigDecimal baseInstallmentAmount =
                                loanOffer.loanAmount.divide(
                                        BigDecimal.valueOf(installmentsCount),
                                        2,
                                        RoundingMode.HALF_UP
                                );

                        BigDecimal installmentAmount =
                                baseInstallmentAmount.add(
                                        baseInstallmentAmount.multiply(rateAsDecimal)
                                );

                        BigDecimal maturityValue =
                                installmentAmount.multiply(BigDecimal.valueOf(installmentsCount));

                        return Map.<String, Object>of(
                                "id", rate.rateId,
                                "rateInterval", rate.rateInterval.getDisplayName(),
                                "value", rate.rate.toString(),
                                "installmentAmount", installmentAmount.toString(),
                                "installmentsCount", installmentsCount,
                                "maturityValue", maturityValue.toString()
                        );
                    })
                    .toList();

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "loanRequest", Map.of(
                                    "id", updatedLoanRequest.loanRequestId,
                                    "offerOwner", Map.of(
                                            "firstname", loanOffer.owner.firstname,
                                            "lastname", loanOffer.owner.lastname,
                                            "photoUrl", loanOffer.owner.profilePhotoUrl
                                    ),
                                    "requestOwner", Map.of(
                                            "firstname", updatedLoanRequest.owner.firstname,
                                            "lastname", updatedLoanRequest.owner.lastname
                                    ),
                                    "loanAmount", loanOffer.loanAmount.toString(),
                                    "loanTerm", loanOffer.loanTermInMonths,
                                    "installmentPlanId", interestRate.rateId,
                                    "installmentPlans", mappedRates,
                                    "reason", updatedLoanRequest.reason,
                                    "status", updatedLoanRequest.status.getDisplayName().toLowerCase()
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

    @GetMapping
    public ResponseEntity<?> retrieveLoanRequests(
            @AuthenticationPrincipal String email,
            @PageableDefault(sort = "createdAt", direction = Sort.Direction.DESC)
            Pageable pageable
    ) {
        try {
            User owner = userService.getCurrentUser(email);

            Page<LoanRequest> loanRequestPage =
                    loanRequestService.getLoanRequests(owner, pageable);

            List<Map<String, Object>> filteredLoanRequests = loanRequestPage.getContent()
                    .stream()
                    .map(request -> {

                        return Map.<String, Object>of(
                                "id", request.loanRequestId,
                                "loanAmount", request.loanOffer.loanAmount.toString(),
                                "loanTerm", request.loanOffer.loanTermInMonths,
                                "status", request.status.getDisplayName().toLowerCase()
                        );
                    })
                    .toList();

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "pendingLoanRequests", filteredLoanRequests,
                            "currentPage", loanRequestPage.getNumber(),
                            "hasMore", loanRequestPage.hasNext()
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
    public ResponseEntity<?> getLoanRequest(@PathVariable Long id) {
        try {
            LoanRequest loanRequest = loanRequestService.getLoanRequest(id);

            LoanOffer loanOffer = loanRequest.loanOffer;

            List<InterestRate> rates = interestRateService.retrieveInterestRates(loanOffer);

            List<Map<String, Object>> mappedRates = rates.stream()
                    .map(rate -> {

                        int intervalMonths =
                                rate.rateInterval == RateInterval.MONTHLY ? 1 :
                                        rate.rateInterval == RateInterval.QUARTERLY ? 3 :
                                                12;

                        int installmentsCount =
                                (loanOffer.loanTermInMonths + intervalMonths - 1) / intervalMonths;

                        BigDecimal rateAsDecimal =
                                rate.rate.divide(BigDecimal.valueOf(100), 6, RoundingMode.HALF_UP);

                        BigDecimal baseInstallmentAmount =
                                loanOffer.loanAmount.divide(
                                        BigDecimal.valueOf(installmentsCount),
                                        2,
                                        RoundingMode.HALF_UP
                                );

                        BigDecimal installmentAmount =
                                baseInstallmentAmount.add(
                                        baseInstallmentAmount.multiply(rateAsDecimal)
                                );

                        BigDecimal maturityValue =
                                installmentAmount.multiply(BigDecimal.valueOf(installmentsCount));

                        return Map.<String, Object>of(
                                "id", rate.rateId,
                                "rateInterval", rate.rateInterval.getDisplayName(),
                                "value", rate.rate.toString(),
                                "installmentAmount", installmentAmount.toString(),
                                "installmentsCount", installmentsCount,
                                "maturityValue", maturityValue.toString()
                        );
                    })
                    .toList();

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "loanRequest", Map.of(
                                    "id", loanRequest.loanRequestId,
                                    "offerOwner", Map.of(
                                            "firstname", loanOffer.owner.firstname,
                                            "lastname", loanOffer.owner.lastname
                                    ),
                                    "requestOwner", Map.of(
                                            "firstname", loanRequest.owner.firstname,
                                            "lastname", loanRequest.owner.lastname,
                                            "photoUrl", loanRequest.owner.profilePhotoUrl
                                    ),
                                    "loanAmount", loanOffer.loanAmount.toString(),
                                    "loanTerm", loanOffer.loanTermInMonths,
                                    "installmentPlanId", loanRequest.interestRate.rateId,
                                    "installmentPlans", mappedRates,
                                    "reason", loanRequest.reason,
                                    "status", loanRequest.status.getDisplayName().toLowerCase()
                            )
                    ),
                    null,
                    java.time.Instant.now().toString()
            );

            return ResponseEntity.status(HttpStatus.CREATED).body(res);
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

    @PostMapping("/decline/{id}")
    public ResponseEntity<?> declineRequest(@PathVariable Long id) {
        try {
            LoanRequest loanRequest = loanRequestService.getLoanRequest(id);

            loanRequestService.closeRequest(loanRequest);

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "message", "Request successfully closed/declined."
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
    @PostMapping("/accept/{id}")
    public ResponseEntity<?> acceptRequest(@PathVariable Long id) {
        try {
            LoanRequest loanRequest = loanRequestService.getLoanRequest(id);

            LoanOffer loanOffer = loanRequest.loanOffer;

            InterestRate interestRate = loanRequest.interestRate;

            int intervalMonths =
                    interestRate.rateInterval == RateInterval.MONTHLY ? 1 :
                            interestRate.rateInterval == RateInterval.QUARTERLY ? 3 :
                                    12;

            int installmentsCount =
                    (loanOffer.loanTermInMonths + intervalMonths - 1) / intervalMonths;

            Loan loan = loanService.createLoan(
                    loanRequest,
                    installmentsCount
            );

            List<LoanInstallment> loanInstallments = loanInstallmentService.createLoanInstallments(
                    loan,
                    interestRate,
                    installmentsCount
            );

            String referenceId = loanTransactionService.generateReferenceId();

            loanTransactionService.createLoanTransaction(
                    loan,
                    TransactionDirection.DEBIT,
                    loan.lender,
                    LoanTransactionReason.DISBURSEMENT,
                    referenceId,
                    loan.loanAmount
            );

            loanTransactionService.createLoanTransaction(
                    loan,
                    TransactionDirection.CREDIT,
                    loan.borrower,
                    LoanTransactionReason.DISBURSEMENT,
                    referenceId,
                    loan.loanAmount
            );

            Wallet borrowerWallet = walletService.getWallet(loan.borrower);

            walletService.addToWalletBalance(
                    borrowerWallet,
                    loan.loanAmount
            );

            List<LoanRequest> loanRequests = loanRequestService.getOfferRequests(loanOffer);

            loanRequests.forEach(request -> {

                if (request.loanRequestId.equals(loanRequest.loanRequestId)) {
                    loanRequestService.acceptRequest(request);
                } else {
                    loanRequestService.closeRequest(request);
                }

            });

            DateTimeFormatter fullMonthDateFormatter  =
                    DateTimeFormatter.ofPattern("MMMM d, yyyy");

            loanOfferService.closeOffer(loanOffer);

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
                            "message", "Request successfully accepted.",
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

            TransactionAspectSupport
                    .currentTransactionStatus()
                    .setRollbackOnly();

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
}
