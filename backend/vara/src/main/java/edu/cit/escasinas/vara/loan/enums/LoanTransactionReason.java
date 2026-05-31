package edu.cit.escasinas.vara.loan.enums;

public enum LoanTransactionReason {
    PAYMENT("Payment"),
    DISBURSEMENT("Disbursement");

    private final String displayName;

    LoanTransactionReason(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
