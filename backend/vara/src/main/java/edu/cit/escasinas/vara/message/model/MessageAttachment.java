package edu.cit.escasinas.vara.message.model;

import edu.cit.escasinas.vara.loan.model.LoanOffer;
import edu.cit.escasinas.vara.message.enums.AttachmentType;
import jakarta.persistence.*;

@Entity
@Table(name = "message_attachments")
public class MessageAttachment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long messageAttachmentId;

    // Foreign Keys ────────────────────────────────────────────────────────────────

    @OneToOne
    @JoinColumn(name = "message_id")
    public Message message;

    @ManyToOne(optional = true)
    @JoinColumn(name = "loan_offer_id", nullable = true)
    public LoanOffer loanOffer;

    // ─────────────────────────────────────────────────────────────────────────────

    @Enumerated(EnumType.STRING)
    public AttachmentType type;

    public MessageAttachment() {}
}
