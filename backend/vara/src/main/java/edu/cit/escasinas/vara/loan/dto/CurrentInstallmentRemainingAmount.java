package edu.cit.escasinas.vara.loan.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record CurrentInstallmentRemainingAmount(
        Long loanId,
        BigDecimal remainingAmount
) {
}
