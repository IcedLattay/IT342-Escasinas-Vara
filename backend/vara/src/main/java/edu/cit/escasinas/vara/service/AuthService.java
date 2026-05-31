package edu.cit.escasinas.vara.service;

import edu.cit.escasinas.vara.dto.*;
import edu.cit.escasinas.vara.model.User;
import edu.cit.escasinas.vara.repository.UserRepository;
import edu.cit.escasinas.vara.security.JwtProvider;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.security.AuthProvider;
import java.util.Optional;
import java.util.UUID;

@Service
public class AuthService {
    public UserRepository userRepository;
    public PasswordEncoder passwordEncoder;
    public JwtProvider tokenProvider;


    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtProvider tokenProvider) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenProvider = tokenProvider;
    }

    public User createUser(RegisterRequest req) {

        if (userRepository.existsByEmail(req.email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email address is already taken."
            );
        }

        User newUser = new User();

        System.out.println("Email from req: " + req.email);
        newUser.firstname = req.firstname;
        newUser.lastname = req.lastname;
        newUser.email = req.email;
        newUser.password = passwordEncoder.encode(req.password);
        newUser.authProvider = AuthProvider.EMAIL;

        return userRepository.save(newUser);
    }

    public AuthResponse authenticate(LoginRequest req) {
        @SuppressWarnings("unchecked")
        AuthenticationStrategy<LoginRequest> strategy =
                (AuthenticationStrategy<LoginRequest>) authenticationStrategyFactory.getStrategy(AuthProvider.EMAIL);

        return strategy.authenticate(req);
    }

    public AuthResponse loginWithGoogle(
            String email,
            String firstname,
            String lastname,
            String profilePhotoUrl
    ) {
        GoogleAuthCommand command = new GoogleAuthCommand(email, firstname, lastname, profilePhotoUrl);

        @SuppressWarnings("unchecked")
        AuthenticationStrategy<GoogleAuthCommand> strategy =
                (AuthenticationStrategy<GoogleAuthCommand>) authenticationStrategyFactory.getStrategy(AuthProvider.GOOGLE);

        return strategy.authenticate(command);
    }

    public AuthResponse authenticateWithGoogleOAuth2User(OAuth2User oauth2User) {
        String email = stringAttr(oauth2User, "email");

        String firstname = stringAttr(oauth2User, "given_name");
        String lastname = stringAttr(oauth2User, "family_name");
        String profilePhotoUrl = stringAttr(oauth2User, "picture");

        System.out.println("ATTRIBUTES: " + oauth2User.getAttributes());

        System.out.println("FIRSTNAME: " + firstname);
        System.out.println("LASTNAME: " + lastname);
        System.out.println("PICTURE: " + profilePhotoUrl);

        if ((firstname == null || firstname.isBlank()) && (lastname == null || lastname.isBlank())) {
            String name = stringAttr(oauth2User, "name");
            if (name != null && !name.isBlank()) {
                String[] parts = name.trim().split("\\s+", 2);
                firstname = parts[0];
                lastname = parts.length > 1 ? parts[1] : "User";
            } else {
                firstname = "Google";
                lastname = "User";
            }
        }

        return loginWithGoogle(email, firstname, lastname, profilePhotoUrl);
    }

    public AuthResponse loginWithGoogle(String email, String firstname, String lastname) {

        if (email == null || email.isBlank()) {
            throw new RuntimeException("Google account email is not available");
        }

        final String resolvedFirstname = (firstname == null || firstname.isBlank()) ? "Google" : firstname;
        final String resolvedLastname = (lastname == null || lastname.isBlank()) ? "User" : lastname;

        Optional<User> existing = userRepository.findByEmail(email);
        User user = existing.orElseGet(() -> userRepository.save(new User(
                resolvedFirstname,
                resolvedLastname,
                email,
                UUID.randomUUID().toString()
        )));

        String token = tokenProvider.generateToken(user);
        return new AuthResponse(token, user);
    }

    private static String stringAttr(OAuth2User oauth2User, String key) {
        Object v = oauth2User.getAttributes().get(key);
        return v == null ? null : String.valueOf(v);
    }

    public void validateEmailUniqueness(EmailUniquessValidationRequest req) {

        if (userRepository.existsByEmail(req.email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email address is already taken."
            );
        }
    }

    public void logout(Long userId) {

    }


}
