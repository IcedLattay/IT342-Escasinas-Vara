package edu.cit.escasinas.vara.message.service;

import edu.cit.escasinas.vara.loan.model.LoanOffer;
import edu.cit.escasinas.vara.message.enums.AttachmentType;
import edu.cit.escasinas.vara.message.model.Conversation;
import edu.cit.escasinas.vara.message.model.Message;
import edu.cit.escasinas.vara.message.model.MessageAttachment;
import edu.cit.escasinas.vara.message.repository.MessageAttachmentRepository;
import edu.cit.escasinas.vara.message.repository.MessageRepository;
import edu.cit.escasinas.vara.user.model.User;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MessageService {
    public MessageRepository messageRepository;
    public MessageAttachmentRepository messageAttachmentRepository;

    public MessageService(
            MessageRepository messageRepository,
            MessageAttachmentRepository messageAttachmentRepository
    ) {
        this.messageRepository = messageRepository;
        this.messageAttachmentRepository = messageAttachmentRepository;
    }

    public List<Message> getConversationMessages(
            Conversation conversation
    ) {
        return messageRepository
                .findByConversationOrderByCreatedAtAsc(conversation);
    }

    public Message createLoanOfferMessage(
            Conversation conversation,
            User sender,
            LoanOffer loanOffer
    ) {

        Message message = new Message();

        message.conversation = conversation;
        message.sender = sender;
        message.message = "I'm interested!";
        message.isUnread = true;

        messageRepository.save(message);

        MessageAttachment attachment =
                new MessageAttachment();

        attachment.message = message;
        attachment.loanOffer = loanOffer;
        attachment.type = AttachmentType.LOAN_OFFER;

        message.attachment = attachment;

        messageAttachmentRepository.save(attachment);

        return message;
    }

    public Message createMessage(
            Conversation conversation,
            User sender,
            String text
    ) {

        Message message = new Message();

        message.conversation = conversation;
        message.sender = sender;
        message.message = text;
        message.isUnread = true;

        return messageRepository.save(message);
    }

    public void markConversationAsRead(
            Conversation conversation,
            User currentUser
    ) {

        List<Message> messages =
                messageRepository.findByConversation(conversation);

        for (Message message : messages) {

            // only mark messages NOT sent by current user
            if (!message.sender.userId.equals(currentUser.userId)
                    && message.isUnread) {
                message.isUnread = false;
            }
        }

        messageRepository.saveAll(messages);
    }
}
