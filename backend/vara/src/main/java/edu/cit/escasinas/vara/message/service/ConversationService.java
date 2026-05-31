package edu.cit.escasinas.vara.message.service;

import edu.cit.escasinas.vara.loan.model.LoanOffer;
import edu.cit.escasinas.vara.loan.repository.LoanOfferRepository;
import edu.cit.escasinas.vara.message.enums.AttachmentType;
import edu.cit.escasinas.vara.message.model.Conversation;
import edu.cit.escasinas.vara.message.model.Message;
import edu.cit.escasinas.vara.message.model.MessageAttachment;
import edu.cit.escasinas.vara.message.repository.ConversationRepository;
import edu.cit.escasinas.vara.message.repository.MessageAttachmentRepository;
import edu.cit.escasinas.vara.message.repository.MessageRepository;
import edu.cit.escasinas.vara.user.model.User;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class ConversationService {
    public ConversationRepository conversationRepository;
    public MessageRepository messageRepository;
    public LoanOfferRepository loanOfferRepository;
    public MessageAttachmentRepository messageAttachmentRepository;

    public ConversationService(
            ConversationRepository conversationRepository,
            MessageRepository messageRepository,
            LoanOfferRepository loanOfferRepository,
            MessageAttachmentRepository messageAttachmentRepository
    ) {
        this.conversationRepository = conversationRepository;
        this.messageRepository = messageRepository;
        this.loanOfferRepository = loanOfferRepository;
        this.messageAttachmentRepository = messageAttachmentRepository;
    }

    public List<Conversation> getMyConvos(User owner) {
        return conversationRepository.findUserConversations(owner);
    }

    public boolean checkConvoIsUnread(
            Conversation conversation,
            User user
    ) {
        return messageRepository.existsByConversationAndSenderNotAndIsUnreadTrue(
                conversation,
                user
        );
    }

    public Conversation getOrCreateConversation(
            User currentUser,
            User otherUser
    ) {

        return conversationRepository
                .findBetweenUsers(currentUser, otherUser)
                .orElseGet(() -> {

                    Conversation newConversation =
                            new Conversation();

                    newConversation.owner1 = currentUser;
                    newConversation.owner2 = otherUser;

                    return conversationRepository.save(newConversation);
                });
    }

    public Conversation retrieveConversation(
            Long conversationId
    ) {

        return conversationRepository
                .findById(conversationId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Conversation not found."
                ));
    }

}
