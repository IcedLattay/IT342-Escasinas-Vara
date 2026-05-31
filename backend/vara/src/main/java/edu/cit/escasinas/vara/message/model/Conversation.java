package edu.cit.escasinas.vara.message.model;

import edu.cit.escasinas.vara.user.model.User;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "conversations")
public class Conversation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long conversationId;

    // Foreign Keys ────────────────────────────────────────────────────────────────

    @ManyToOne(optional = false)
    @JoinColumn(name = "owner1_id", nullable = false)
    public User owner1;

    @ManyToOne(optional = false)
    @JoinColumn(name = "owner2_id", nullable = false)
    public User owner2;

    // ─────────────────────────────────────────────────────────────────────────────

    @Column(name = "created_at", updatable = false)
    @CreationTimestamp
    public LocalDateTime createdAt;

    public Conversation() {}

    @OneToMany(mappedBy = "conversation")
    public List<Message> messages = new ArrayList<>();
}
