package edu.cit.escasinas.vara.auth.dto;

public class GoogleAuthCommand {
    private final String email;
    private final String firstname;
    private final String lastname;
    private final String profilePhotoUrl;

    public GoogleAuthCommand(String email, String firstname, String lastname, String profilePhotoUrl) {
        this.email = email;
        this.firstname = firstname;
        this.lastname = lastname;
        this.profilePhotoUrl = profilePhotoUrl;
    }

    public String getEmail() {
        return email;
    }

    public String getFirstname() {
        return firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public  String getProfilePhotoUrl() { return profilePhotoUrl; }
}
