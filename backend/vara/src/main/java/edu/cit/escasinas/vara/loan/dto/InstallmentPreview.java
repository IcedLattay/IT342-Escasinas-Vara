package edu.cit.escasinas.vara.loan.dto;

import edu.cit.escasinas.vara.loan.enums.InstallmentStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class InstallmentPreview {
    public Integer installmentNumber;
    public LocalDateTime dueAt;
    public BigDecimal installmentAmount;
    public BigDecimal remainingAmount;
    public InstallmentStatus status;
}
