package edu.cit.escasinas.vara.message.repository;

import edu.cit.escasinas.vara.message.model.Conversation;
import edu.cit.escasinas.vara.message.model.Message;
import edu.cit.escasinas.vara.user.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
    boolean existsByConversationAndSenderNotAndIsUnreadTrue(
      Conversation conversation,
      User user
    );
    List<Message> findByConversationOrderByCreatedAtAsc(
            Conversation conversation
    );
    List<Message> findByConversation(
            Conversation conversation
    );
}
