package edu.cit.escasinas.vara.loan.dto;

import java.time.LocalDateTime;

public record CurrentInstallmentDueDate(
        Long loanId,
        LocalDateTime dueAt
) {
}
