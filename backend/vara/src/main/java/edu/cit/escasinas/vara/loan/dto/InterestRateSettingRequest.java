package edu.cit.escasinas.vara.loan.dto;

import edu.cit.escasinas.vara.loan.enums.RateInterval;

import java.math.BigDecimal;

public class InterestRateSettingRequest {
    public RateInterval rateInterval;
    public BigDecimal rate;

    InterestRateSettingRequest() {}
}
