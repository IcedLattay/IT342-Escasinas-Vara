package edu.cit.escasinas.vara.message.model;

import edu.cit.escasinas.vara.user.model.User;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "messages")
public class Message {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long messageId;

    // Foreign Keys ────────────────────────────────────────────────────────────────

    @ManyToOne(optional = false)
    @JoinColumn(name = "conversation_id", nullable = false)
    public Conversation conversation;

    @ManyToOne(optional = false)
    @JoinColumn(name = "sender_id", nullable = false)
    public User sender;

    // ─────────────────────────────────────────────────────────────────────────────

    public String message;

    @Column(name = "is_unread")
    public boolean isUnread;

    @Column(name = "created_at", updatable = false)
    @CreationTimestamp
    public LocalDateTime createdAt;

    public Message() {}

    @OneToOne(mappedBy = "message", cascade = CascadeType.ALL)
    public MessageAttachment attachment;
}
