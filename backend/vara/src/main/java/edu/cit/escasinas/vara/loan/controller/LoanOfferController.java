package edu.cit.escasinas.vara.loan.controller;

import edu.cit.escasinas.vara.loan.dto.LoanOfferCreationRequest;
import edu.cit.escasinas.vara.loan.model.InterestRate;
import edu.cit.escasinas.vara.loan.model.LoanOffer;
import edu.cit.escasinas.vara.loan.service.InterestRateService;
import edu.cit.escasinas.vara.loan.service.LoanOfferService;
import edu.cit.escasinas.vara.shared.dto.ApiError;
import edu.cit.escasinas.vara.shared.dto.ApiResponse;
import edu.cit.escasinas.vara.user.model.User;
import edu.cit.escasinas.vara.user.service.UserService;
import edu.cit.escasinas.vara.wallet.model.Wallet;
import edu.cit.escasinas.vara.wallet.service.WalletService;
import jakarta.transaction.Transactional;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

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

    public LoanOfferController(
            LoanOfferService loanOfferService,
            UserService userService,
            WalletService walletService,
            InterestRateService interestRateService
    ) {
        this.loanOfferService = loanOfferService;
        this.userService = userService;
        this.walletService = walletService;
        this.interestRateService = interestRateService;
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

            int requestsCount = ThreadLocalRandom.current().nextInt(0, 21);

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
    public ResponseEntity<?> retrieveOffersMade(@AuthenticationPrincipal String email) {
        try {
            User owner = userService.getCurrentUser(email);

            List<LoanOffer> loanOffersMade = loanOfferService.retrieveOpenOffersMade(owner);

            List<Map<String, Object>> filteredLoanOffersMade = loanOffersMade.stream()
                    .map(offer -> Map.<String, Object>of(
                            "id", offer.loanOfferId,
                            "requestsCount", ThreadLocalRandom.current().nextInt(0, 21),
                            "loanAmount", offer.loanAmount,
                            "loanTerm", offer.loanTermInMonths
                    ))
                    .toList();

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of("openLoanOffersMade", filteredLoanOffersMade),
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

    @GetMapping("/")
    public ResponseEntity<?> retrieveLoanOffers(
            @AuthenticationPrincipal String email,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "9") int size
    ) {
        try {
            User owner = userService.getCurrentUser(email);

            Page<LoanOffer> loanOfferPage =
                    loanOfferService.retrieveLoanOffers(owner, page, size);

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
                                        "lastname", offer.owner.lastname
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
}
