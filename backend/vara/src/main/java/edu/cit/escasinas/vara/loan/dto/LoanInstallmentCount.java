package edu.cit.escasinas.vara.loan.dto;

public record LoanInstallmentCount (
        Long loanId,
        Long unpaidInstallmentsCount
) {}
