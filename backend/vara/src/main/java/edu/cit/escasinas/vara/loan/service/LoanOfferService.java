package edu.cit.escasinas.vara.loan.service;

import edu.cit.escasinas.vara.loan.dto.InterestRateSettingRequest;
import edu.cit.escasinas.vara.loan.dto.LoanOfferCreationRequest;
import edu.cit.escasinas.vara.loan.dto.OfferRequestCount;
import edu.cit.escasinas.vara.loan.enums.LoanOfferStatus;
import edu.cit.escasinas.vara.loan.enums.LoanRequestStatus;
import edu.cit.escasinas.vara.loan.model.InterestRate;
import edu.cit.escasinas.vara.loan.model.LoanOffer;
import edu.cit.escasinas.vara.loan.repository.InterestRateRepository;
import edu.cit.escasinas.vara.loan.repository.LoanOfferRepository;
import edu.cit.escasinas.vara.loan.repository.LoanRequestRepository;
import edu.cit.escasinas.vara.user.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;

@Service
public class LoanOfferService{
    public LoanOfferRepository loanOfferRepository;
    public InterestRateRepository interestRateRepository;
    public LoanRequestRepository loanRequestRepository;

    public LoanOfferService(
            LoanOfferRepository loanOfferRepository,
            InterestRateRepository interestRateRepository,
            LoanRequestRepository loanRequestRepository
    ) {
        this.loanOfferRepository = loanOfferRepository;
        this.interestRateRepository = interestRateRepository;
        this.loanRequestRepository = loanRequestRepository;
    }

    public LoanOffer createLoanOffer(
            User owner,
            LoanOfferCreationRequest request
    ) {

        LoanOffer newLoanOffer = new LoanOffer();
        newLoanOffer.owner = owner;
        newLoanOffer.loanAmount = request.amount;
        newLoanOffer.loanTermInMonths = request.loanTermInMonths;
        newLoanOffer.status = LoanOfferStatus.OPEN;

        loanOfferRepository.save(newLoanOffer);

        for (InterestRateSettingRequest dto : request.interestRates) {
            InterestRate rate = new InterestRate();
            rate.loanOffer = newLoanOffer;
            rate.rateInterval = dto.rateInterval;
            rate.rate = dto.rate;

            int numberOfInstallments = switch (dto.rateInterval) {
                case MONTHLY -> request.loanTermInMonths;
                case QUARTERLY -> (int) Math.ceil(request.loanTermInMonths / 3.0);
                case ANNUAL -> (int) Math.ceil(request.loanTermInMonths / 12.0);
            };

            BigDecimal rateDecimal =
                    dto.rate.divide(BigDecimal.valueOf(100));

            BigDecimal totalInterest =
                    request.amount
                            .multiply(rateDecimal)
                            .multiply(BigDecimal.valueOf(numberOfInstallments));

            rate.maturityValue =
                    request.amount.add(totalInterest);

            interestRateRepository.save(rate);
        }

        return newLoanOffer;
    }

    public Page<LoanOffer> retrieveOpenOffersMade(
            User owner,
            Pageable pageable
    ) {
        return loanOfferRepository.findByOwnerAndStatus(
                owner,
                LoanOfferStatus.OPEN,
                pageable
        );
    }

    public Page<LoanOffer> retrieveLoanOffers(
            User owner,
            Pageable pageable
    ) {
        return loanOfferRepository.findAvailableLoanOffers(
                owner,
                LoanOfferStatus.OPEN,
                pageable
        );
    }

    public LoanOffer retrieveLoanOffer(Long id) {
        return loanOfferRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Loan offer not found."));
    }

    public long getRequestsCount(LoanOffer loanOffer) {
        return loanRequestRepository.countByLoanOfferAndStatus(
                loanOffer,
                LoanRequestStatus.PENDING
        );
    }

    public List<OfferRequestCount> getRequestsCountPerOffer() {
        return loanRequestRepository.countRequestsPerOfferByStatus(
                LoanRequestStatus.PENDING
        );
    }

    public void closeOffer(LoanOffer loanOffer) {
        loanOffer.status = LoanOfferStatus.CLOSE;

        loanOfferRepository.save(loanOffer);
    }
}
