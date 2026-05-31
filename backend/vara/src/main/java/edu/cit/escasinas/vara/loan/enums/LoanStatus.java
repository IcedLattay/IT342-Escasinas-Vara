package edu.cit.escasinas.vara.loan.enums;

public enum LoanStatus {
    ONGOING("Ongoing"),
    CLOSED("Closed");

    private final String displayName;

    LoanStatus(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
