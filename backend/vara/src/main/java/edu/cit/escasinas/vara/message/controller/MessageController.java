package edu.cit.escasinas.vara.message.controller;

import edu.cit.escasinas.vara.message.dto.SendMessageRequest;
import edu.cit.escasinas.vara.message.model.Conversation;
import edu.cit.escasinas.vara.message.model.Message;
import edu.cit.escasinas.vara.message.service.ConversationService;
import edu.cit.escasinas.vara.message.service.MessageService;
import edu.cit.escasinas.vara.shared.dto.ApiError;
import edu.cit.escasinas.vara.shared.dto.ApiResponse;
import edu.cit.escasinas.vara.user.model.User;
import edu.cit.escasinas.vara.user.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/messages")
public class MessageController {
    public MessageService messageService;
    public UserService userService;
    public ConversationService conversationService;
    public SimpMessagingTemplate messagingTemplate;

    public MessageController(
            MessageService messageService,
            UserService userService,
            ConversationService conversationService,
            SimpMessagingTemplate messagingTemplate
    ) {
        this.messageService = messageService;
        this.userService = userService;
        this.conversationService = conversationService;
        this.messagingTemplate = messagingTemplate;
    }

    @PostMapping
    public ResponseEntity<?> sendMessage(
            @RequestBody SendMessageRequest request,
            @AuthenticationPrincipal String email
    ) {

        try {

            User currentUser =
                    userService.getCurrentUser(email);

            Conversation conversation =
                    conversationService.retrieveConversation(
                            request.conversationId
                    );

            // VALIDATE USER BELONGS TO CONVERSATION
            boolean isOwner1 =
                    conversation.owner1.userId.equals(
                            currentUser.userId
                    );

            boolean isOwner2 =
                    conversation.owner2.userId.equals(
                            currentUser.userId
                    );

            if (!isOwner1 && !isOwner2) {
                throw new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "You are not part of this conversation."
                );
            }

            // CREATE MESSAGE
            Message message =
                    messageService.createMessage(
                            conversation,
                            currentUser,
                            request.text
                    );

            // MAP MESSAGE
            Map<String, Object> mappedMessage =
                    new HashMap<>();

            mappedMessage.put(
                    "id",
                    message.messageId
            );

            mappedMessage.put(
                    "senderId",
                    message.sender.userId
            );

            mappedMessage.put(
                    "text",
                    message.message
            );

            mappedMessage.put(
                    "timestamp",
                    message.createdAt.toString()
            );

            mappedMessage.put(
                    "attachment",
                    null
            );

            User otherUser = currentUser.userId.equals(conversation.owner1.userId) ? conversation.owner2 : conversation.owner1;

            messagingTemplate.convertAndSend(
                    "/topic/conversations/" + otherUser.userId,
                    Map.of(
                            "conversationId", conversation.conversationId,
                            "isUnread", true,
                            "message", mappedMessage
                    )
            );

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "message",
                            mappedMessage
                    ),
                    null,
                    java.time.Instant.now().toString()
            );

            return ResponseEntity.ok(res);

        } catch (ResponseStatusException e) {

            ApiResponse res = new ApiResponse(
                    false,
                    null,
                    new ApiError(
                            "REQ-001",
                            e.getReason(),
                            e.getMessage()
                    ),
                    java.time.Instant.now().toString()
            );

            return ResponseEntity
                    .status(e.getStatusCode())
                    .body(res);
        }
    }


}
