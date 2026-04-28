package edu.cit.escasinas.vara.loan.dto;

import java.math.BigDecimal;
import java.util.List;

public class LoanOfferCreationRequest {
    public BigDecimal amount;
    public Integer loanTermInMonths;
    public List<InterestRateSettingRequest> interestRates;

    LoanOfferCreationRequest() {}
}
