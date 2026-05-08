package edu.cit.escasinas.vara.loan.service;

import edu.cit.escasinas.vara.loan.dto.LoanRequestCreationRequest;
import edu.cit.escasinas.vara.loan.enums.LoanRequestStatus;
import edu.cit.escasinas.vara.loan.model.InterestRate;
import edu.cit.escasinas.vara.loan.model.LoanOffer;
import edu.cit.escasinas.vara.loan.model.LoanRequest;
import edu.cit.escasinas.vara.loan.repository.LoanRequestRepository;
import edu.cit.escasinas.vara.user.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class LoanRequestService {
    public LoanRequestRepository loanRequestRepository;

    public LoanRequestService(
            LoanRequestRepository loanRequestRepository
    ) {
        this.loanRequestRepository = loanRequestRepository;
    }

    public LoanRequest createLoanRequest(
            User owner,
            LoanOffer loanOffer,
            InterestRate interestRate,
            LoanRequestCreationRequest request
    ) {

        LoanRequest loanRequest = new LoanRequest();
        loanRequest.loanOffer = loanOffer;
        loanRequest.owner = owner;
        loanRequest.interestRate = interestRate;
        loanRequest.reason = request.reason;
        loanRequest.status = LoanRequestStatus.PENDING;

        return loanRequestRepository.save(loanRequest);
    }

    public LoanRequest getLoanRequest(Long id) {
        return loanRequestRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Loan request not found."));
    }

    public LoanRequest updateLoanRequest(
            LoanRequest loanRequest,
            InterestRate interestRate,
            String reason
    ) {
        loanRequest.interestRate = interestRate;
        loanRequest.reason = reason;
        return loanRequestRepository.save(loanRequest);
    }

    public Page<LoanRequest> getLoanRequests(
            User owner,
            Pageable pageable
    ) {
        return loanRequestRepository.findByOwnerAndStatus(
                owner,
                LoanRequestStatus.PENDING,
                pageable
        );
    }

    public List<LoanRequest> getOfferRequests(
            LoanOffer loanOffer
    ) {
        return loanRequestRepository.findByLoanOfferAndStatus(
                loanOffer,
                LoanRequestStatus.PENDING
        );
    }

    public void closeRequest(LoanRequest loanRequest) {
        loanRequest.status = LoanRequestStatus.CLOSE;

        loanRequestRepository.save(loanRequest);
    }

    public void acceptRequest(LoanRequest loanRequest) {
        loanRequest.status = LoanRequestStatus.ACCEPTED;

        loanRequestRepository.save(loanRequest);
    }
}
