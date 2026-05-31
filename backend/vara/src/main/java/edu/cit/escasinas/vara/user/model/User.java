package edu.cit.escasinas.vara.user.model;

import edu.cit.escasinas.vara.auth.enums.AuthProvider;
import edu.cit.escasinas.vara.loan.model.Loan;
import edu.cit.escasinas.vara.loan.model.LoanOffer;
import edu.cit.escasinas.vara.loan.model.LoanTransaction;
import edu.cit.escasinas.vara.message.model.Conversation;
import edu.cit.escasinas.vara.message.model.Message;
import edu.cit.escasinas.vara.wallet.model.Wallet;
import edu.cit.escasinas.vara.wallet.model.WalletTransaction;
import edu.cit.escasinas.vara.wallet.model.WithdrawalAccount;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name="users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long userId;

    @Column(name = "profile_photo_url")
    public String profilePhotoUrl;

    @Column(name = "first_name")
    public String firstname;

    @Column(name = "last_name")
    public String lastname;

    @Column(name = "email", unique = true)
    public String email;

    public String password;

    @Column(name = "auth_provider")
    public AuthProvider authProvider;

    @Column(name = "is_active")
    public Boolean isActive;

    @Column(name = "created_at", updatable = false)
    @CreationTimestamp
    public LocalDateTime createdAt;

    @Column(name = "updated_at")
    @UpdateTimestamp
    public LocalDateTime updatedAt;

    public User(){}

    public User(
            String firstname,
            String lastname,
            String email,
            String password,
            String profilePhotoUrl,
            AuthProvider authProvider
    ) {
        this.firstname = firstname;
        this.lastname = lastname;
        this.email = email;
        this.password = password;
        this.profilePhotoUrl = profilePhotoUrl;
        this.authProvider = authProvider;
    }

    @OneToOne(mappedBy = "owner", cascade = CascadeType.ALL)
    public Wallet wallet;

    @OneToMany(mappedBy = "owner")
    public List<WalletTransaction> walletTransactions = new ArrayList<>();

    @OneToMany(mappedBy = "owner", cascade = CascadeType.ALL, orphanRemoval = true)
    public List<WithdrawalAccount> withdrawalAccounts = new ArrayList<>();

    @OneToMany(mappedBy = "owner", cascade = CascadeType.ALL)
    public List<LoanOffer> loanOffers = new ArrayList<>();

    @OneToMany(mappedBy = "lender")
    public List<Loan> issuedLoans = new ArrayList<>();

    @OneToMany(mappedBy = "borrower")
    public List<Loan> borrowedLoans = new ArrayList<>();

    @OneToMany(mappedBy = "owner")
    public List<LoanTransaction> loanTransactions = new ArrayList<>();

    @OneToMany(mappedBy = "owner1")
    public List<Conversation> conversations1 = new ArrayList<>();

    @OneToMany(mappedBy = "owner2")
    public List<Conversation> conversations2 = new ArrayList<>();

    @OneToMany(mappedBy = "sender")
    public List<Message> messages = new ArrayList<>();
}
