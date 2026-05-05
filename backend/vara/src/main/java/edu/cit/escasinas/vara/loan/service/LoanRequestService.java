package edu.cit.escasinas.vara.loan.service;

import edu.cit.escasinas.vara.loan.dto.LoanRequestCreationRequest;
import edu.cit.escasinas.vara.loan.enums.LoanRequestStatus;
import edu.cit.escasinas.vara.loan.model.InterestRate;
import edu.cit.escasinas.vara.loan.model.LoanOffer;
import edu.cit.escasinas.vara.loan.model.LoanRequest;
import edu.cit.escasinas.vara.loan.repository.LoanRequestRepository;
import edu.cit.escasinas.vara.user.model.User;
import org.springframework.stereotype.Service;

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
}
