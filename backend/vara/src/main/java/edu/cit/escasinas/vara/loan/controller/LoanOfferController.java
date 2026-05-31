package edu.cit.escasinas.vara.loan.controller;

import edu.cit.escasinas.vara.loan.dto.LoanOfferCreationRequest;
import edu.cit.escasinas.vara.loan.dto.OfferRequestCount;
import edu.cit.escasinas.vara.loan.enums.RateInterval;
import edu.cit.escasinas.vara.loan.model.InterestRate;
import edu.cit.escasinas.vara.loan.model.LoanOffer;
import edu.cit.escasinas.vara.loan.model.LoanRequest;
import edu.cit.escasinas.vara.loan.service.InterestRateService;
import edu.cit.escasinas.vara.loan.service.LoanOfferService;
import edu.cit.escasinas.vara.loan.service.LoanRequestService;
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
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

@RestController
@RequestMapping("/loan-offers")
public class LoanOfferController {
    public LoanOfferService loanOfferService;
    public UserService userService;
    public WalletService walletService;
    public InterestRateService interestRateService;
    public LoanRequestService loanRequestService;

    public LoanOfferController(
            LoanOfferService loanOfferService,
            UserService userService,
            WalletService walletService,
            InterestRateService interestRateService,
            LoanRequestService loanRequestService
    ) {
        this.loanOfferService = loanOfferService;
        this.userService = userService;
        this.walletService = walletService;
        this.interestRateService = interestRateService;
        this.loanRequestService = loanRequestService;
    }

    @Transactional
    @PostMapping("/create")
    public ResponseEntity<?> createLoanOffer(
            @AuthenticationPrincipal String email,
            @RequestBody LoanOfferCreationRequest request
            ) {
        try {
            User owner = userService.getCurrentUser(email);
            Wallet wallet = walletService.getWallet(owner);

            LoanOffer newLoanOffer = loanOfferService.createLoanOffer(owner, request);

            walletService.deductWalletBalance(wallet, request.amount);

            long requestsCount = loanOfferService.getRequestsCount(newLoanOffer);

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "newLoanOffer", Map.of(
                                    "id", newLoanOffer.loanOfferId,
                                    "requestsCount", requestsCount,
                                    "loanAmount", newLoanOffer.loanAmount,
                                    "loanTerm", newLoanOffer.loanTermInMonths
                            )
                    ),
                    null,
                    java.time.Instant.now().toString()
            );

            return ResponseEntity.status(HttpStatus.CREATED).body(res);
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

    @GetMapping("/me")
    public ResponseEntity<?> retrieveOffersMade(
            @AuthenticationPrincipal String email,
            @PageableDefault(sort = "createdAt", direction = Sort.Direction.DESC)
            Pageable pageable
    ) {
        try {
            User owner = userService.getCurrentUser(email);

            Page<LoanOffer> loanOfferPage =
                    loanOfferService.retrieveOpenOffersMade(owner, pageable);

            List<OfferRequestCount> requestsCountPerOffer = loanOfferService.getRequestsCountPerOffer();

            List<Map<String, Object>> filteredLoanOffersMade = loanOfferPage.getContent()
                    .stream()
                    .map(offer -> {

                        long requestsCount = requestsCountPerOffer.stream()
                                .filter(count ->
                                        count.offerId().equals(offer.loanOfferId)
                                )
                                .map(OfferRequestCount::requestCount)
                                .findFirst()
                                .orElse(0L);

                        return Map.<String, Object>of(
                                "id", offer.loanOfferId,
                                "requestsCount", requestsCount,
                                "loanAmount", offer.loanAmount,
                                "loanTerm", offer.loanTermInMonths
                        );
                    })
                    .toList();

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "openLoanOffersMade", filteredLoanOffersMade,
                            "currentPage", loanOfferPage.getNumber(),
                            "hasMore", loanOfferPage.hasNext()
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
    public ResponseEntity<?> retrieveLoanOffers(
            @AuthenticationPrincipal String email,
            @PageableDefault(sort = "createdAt", direction = Sort.Direction.DESC)
            Pageable pageable
    ) {
        try {
            User owner = userService.getCurrentUser(email);

            Page<LoanOffer> loanOfferPage =
                    loanOfferService.retrieveLoanOffers(owner, pageable);

            List<Map<String, Object>> filteredLoanOffers = loanOfferPage.getContent()
                    .stream()
                    .map(offer -> {

                        List<InterestRate> rates = interestRateService.retrieveInterestRates(offer);

                        List<Map<String, Object>> mappedRates = rates.stream()
                                .map(rate -> Map.<String, Object>of(
                                        "rateInterval", rate.rateInterval.getDisplayName(),
                                        "value", rate.rate.toString()
                                ))
                                .toList();

                        return Map.<String, Object>of(
                                "id", offer.loanOfferId,
                                "requestsCount", ThreadLocalRandom.current().nextInt(0, 21),
                                "loanAmount", offer.loanAmount,
                                "loanTerm", offer.loanTermInMonths,
                                "owner", Map.of(
                                        "firstname", offer.owner.firstname,
                                        "lastname", offer.owner.lastname,
                                        "photoUrl", offer.owner.profilePhotoUrl
                                ),
                                "interestRates", mappedRates
                        );
                    })
                    .toList();

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "openLoanOffers", filteredLoanOffers,
                            "currentPage", loanOfferPage.getNumber(),
                            "hasMore", loanOfferPage.hasNext()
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
    public ResponseEntity<?> retrieveLoanOffer(@PathVariable Long id) {
        try {
            LoanOffer loanOffer = loanOfferService.retrieveLoanOffer(id);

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
                            "loanOffer", Map.of(
                                    "loanAmount", loanOffer.loanAmount.toString(),
                                    "loanTerm", loanOffer.loanTermInMonths,
                                    "owner", Map.of(
                                            "firstname", loanOffer.owner.firstname,
                                            "lastname", loanOffer.owner.lastname,
                                            "photoUrl", loanOffer.owner.profilePhotoUrl
                                    ),
                                    "interestRates", mappedRates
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

    @GetMapping("/requests/{id}")
    public ResponseEntity<?> retrieveLoanOfferAndRequests(@PathVariable Long id) {
        try {
            LoanOffer loanOffer = loanOfferService.retrieveLoanOffer(id);
            List<LoanRequest> loanRequests = loanRequestService.getOfferRequests(loanOffer);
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
                                "installmentCount", installmentsCount,
                                "maturityValue", maturityValue.toString()
                        );
                    })
                    .toList();

            List<Map<String, Object>> mappedLoanRequests = loanRequests.stream()
                    .map(request -> {
                        return Map.<String, Object>of(
                                "id", request.loanRequestId,
                                "owner", Map.of(
                                        "firstname", request.owner.firstname,
                                        "lastname", request.owner.lastname,
                                        "photoUrl", request.owner.profilePhotoUrl
                                ),
                                "installmentPlanId", request.interestRate.rateId,
                                "reason", request.reason
                        );
                    })
                    .toList();

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "loanOffer", Map.of(
                                    "id", loanOffer.loanOfferId,
                                    "loanAmount", loanOffer.loanAmount.toString(),
                                    "loanTerm", loanOffer.loanTermInMonths,
                                    "installmentPlans", mappedRates,
                                    "requests", mappedLoanRequests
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
}
