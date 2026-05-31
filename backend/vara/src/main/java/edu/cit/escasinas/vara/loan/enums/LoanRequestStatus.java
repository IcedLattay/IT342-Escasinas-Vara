package edu.cit.escasinas.vara.loan.enums;

public enum LoanRequestStatus {
    PENDING("Pending"),
    ACCEPTED("Accepted"),
    CLOSE("Close");

    private final String displayName;

    LoanRequestStatus(String displayName) {this.displayName = displayName;}

    public String getDisplayName() {return displayName;}
}
