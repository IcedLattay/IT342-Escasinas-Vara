package edu.cit.escasinas.vara.loan.enums;

public enum RateInterval {
    MONTHLY("Monthly"),
    QUARTERLY("Quarterly"),
    ANNUAL("Annual");

    private final String displayName;

    RateInterval(String displayName) {this.displayName = displayName;}

    public String getDisplayName() {return displayName;}
}
