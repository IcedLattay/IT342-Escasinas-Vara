package edu.cit.escasinas.vara.loan.service;

import edu.cit.escasinas.vara.loan.model.InterestRate;
import edu.cit.escasinas.vara.loan.model.LoanOffer;
import edu.cit.escasinas.vara.loan.repository.InterestRateRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class InterestRateService {
    public InterestRateRepository interestRateRepository;

    public InterestRateService(InterestRateRepository interestRateRepository) {
        this.interestRateRepository = interestRateRepository;
    }

    public List<InterestRate> retrieveInterestRates(LoanOffer loanOffer) {
        return interestRateRepository.findByLoanOffer(loanOffer);
    }

    public InterestRate retrieveInterestRate(Long id) {
        return interestRateRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Loan offer not found."));
    }
}
