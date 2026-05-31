package edu.cit.escasinas.vara.message.controller;

import edu.cit.escasinas.vara.loan.model.Loan;
import edu.cit.escasinas.vara.loan.model.LoanOffer;
import edu.cit.escasinas.vara.loan.service.InterestRateService;
import edu.cit.escasinas.vara.loan.service.LoanOfferService;
import edu.cit.escasinas.vara.loan.service.LoanService;
import edu.cit.escasinas.vara.message.dto.CreateConversationRequest;
import edu.cit.escasinas.vara.message.enums.AttachmentType;
import edu.cit.escasinas.vara.message.model.Conversation;
import edu.cit.escasinas.vara.message.model.Message;
import edu.cit.escasinas.vara.message.model.MessageAttachment;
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
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/conversations")
public class ConversationController {
    public ConversationService conversationService;
    public UserService userService;
    public LoanService loanService;
    public MessageService messageService;
    public InterestRateService interestRateService;
    public LoanOfferService loanOfferService;
    public SimpMessagingTemplate messagingTemplate;

    public ConversationController(
            ConversationService conversationService,
            UserService userService,
            LoanService loanService,
            MessageService messageService,
            InterestRateService interestRateService,
            LoanOfferService loanOfferService,
            SimpMessagingTemplate messagingTemplate
    ) {
        this.conversationService = conversationService;
        this.userService = userService;
        this.loanService = loanService;
        this.messageService = messageService;
        this.interestRateService = interestRateService;
        this.loanOfferService = loanOfferService;
        this.messagingTemplate = messagingTemplate;
    }

    @GetMapping("/me")
    public ResponseEntity<?> getMyConvos(
            @AuthenticationPrincipal String email
    ) {
        try {
            User currentUser = userService.getCurrentUser(email);

            List<Conversation> myConvos =
                    conversationService.getMyConvos(currentUser);

            List<Map<String, Object>> mappedMyConvos =
                    myConvos.stream()
                            .map(conversation -> {

                                User otherUser;

                                if (conversation.owner1.userId.equals(currentUser.userId)) {
                                    otherUser = conversation.owner2;
                                } else {
                                    otherUser = conversation.owner1;
                                }

                                boolean isUnread =
                                        conversationService.checkConvoIsUnread(
                                                conversation,
                                                currentUser
                                        );

                                Optional<Loan> ongoingLoan =
                                        loanService.getOngoingLoanBetweenUsers(
                                                currentUser,
                                                otherUser
                                        );

                                boolean hasOngoingLoan = ongoingLoan.isPresent();

                                Map<String, Object> mappedConvo =
                                        new HashMap<>();

                                mappedConvo.put("id", conversation.conversationId);

                                mappedConvo.put("otherUser", Map.of(
                                        "id", otherUser.userId,
                                        "name", otherUser.firstname + " " + otherUser.lastname,
                                        "photoUrl", otherUser.profilePhotoUrl
                                ));

                                mappedConvo.put("isUnread", isUnread);

                                mappedConvo.put("hasOngoingLoan", hasOngoingLoan);

                                if (hasOngoingLoan) {

                                    Loan loan = ongoingLoan.get();

                                    mappedConvo.put("loanDetails", Map.of(
                                            "loanId", loan.loanId,
                                            "loanAmount", loan.loanAmount.toString(),
                                            "loanTerm", loan.loanTermInMonths,
                                            "status", loan.status.getDisplayName()
                                    ));
                                } else {
                                    mappedConvo.put("loanDetails", null);
                                }


                                return mappedConvo;
                            })
                            .toList();

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "conversations", mappedMyConvos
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

    @GetMapping("/messages/me")
    public ResponseEntity<?> getConvoMessages(
            @AuthenticationPrincipal String email
    ) {
        try {
            User currentUser = userService.getCurrentUser(email);

            List<Conversation> myConvos =
                    conversationService.getMyConvos(currentUser);

            List<Map<String, Object>> mappedMyConvosMessages =
                    myConvos.stream()
                            .map(conversation -> {

                                List<Map<String, Object>> mappedMessages =
                                        messageService.getConversationMessages(conversation)
                                                .stream()
                                                .map(message -> {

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

                                                    // attachment
                                                    if (message.attachment != null) {

                                                        Map<String, Object> mappedAttachment =
                                                                new HashMap<>();

                                                        mappedAttachment.put(
                                                                "type",
                                                                message.attachment.type
                                                        );

                                                        if (message.attachment.type == AttachmentType.LOAN_OFFER) {

                                                            LoanOffer loanOffer =
                                                                    message.attachment.loanOffer;

                                                            List<Map<String, Object>> mappedInterestRates =
                                                                    interestRateService
                                                                            .retrieveInterestRates(loanOffer)
                                                                            .stream()
                                                                            .map(rate -> Map.<String, Object>of(
                                                                                    "rateInterval",
                                                                                    rate.rateInterval.getDisplayName(),
                                                                                    "value",
                                                                                    rate.rate
                                                                            ))
                                                                            .toList();

                                                            mappedAttachment.put(
                                                                    "loanOffer",
                                                                    Map.of(
                                                                            "loanAmount",
                                                                            loanOffer.loanAmount.toString(),
                                                                            "interestRates",
                                                                            mappedInterestRates,
                                                                            "loanTerm",
                                                                            loanOffer.loanTermInMonths
                                                                    )
                                                            );
                                                        }

                                                        mappedMessage.put(
                                                                "attachment",
                                                                mappedAttachment
                                                        );

                                                    } else {
                                                        mappedMessage.put("attachment", null);
                                                    }

                                                    return mappedMessage;
                                                })
                                                .toList();

                                return Map.of(
                                        "conversationId", conversation.conversationId,
                                        "messages",mappedMessages
                                );
                            })
                            .toList();


            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "conversations", mappedMyConvosMessages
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

    @PostMapping
    public ResponseEntity<?> createConversation(
            @RequestBody CreateConversationRequest request,
            @AuthenticationPrincipal String email
    ) {

        try {

            User currentUser =
                    userService.getCurrentUser(email);

            LoanOffer loanOffer =
                    loanOfferService.retrieveLoanOffer(request.loanOfferId);

            User owner = loanOffer.owner;

            Conversation conversation =
                    conversationService.getOrCreateConversation(
                            currentUser,
                            owner
                    );

            Message message =
                    messageService.createLoanOfferMessage(
                            conversation,
                            currentUser,
                            loanOffer
                    );

            // DETERMINE OTHER USER
            User otherUser;

            if (conversation.owner1.userId.equals(currentUser.userId)) {
                otherUser = conversation.owner2;
            } else {
                otherUser = conversation.owner1;
            }

            // MAP CONVERSATION
            Map<String, Object> mappedConversation =
                    new HashMap<>();

            mappedConversation.put(
                    "id",
                    conversation.conversationId
            );

            mappedConversation.put(
                    "otherUser",
                    Map.of(
                            "id",
                            otherUser.userId,
                            "name",
                            otherUser.firstname + " " + otherUser.lastname,
                            "photoUrl",
                            otherUser.profilePhotoUrl
                    )
            );

            mappedConversation.put(
                    "isUnread",
                    false
            );

            // MAP ATTACHMENT
            MessageAttachment attachment = message.attachment;

            Map<String, Object> mappedAttachment =
                    new HashMap<>();

            mappedAttachment.put(
                    "type",
                    attachment.type
            );

            // MAP LOAN OFFER
            LoanOffer attachedLoanOffer =
                    attachment.loanOffer;

            List<Map<String, Object>> mappedInterestRates =
                    interestRateService
                            .retrieveInterestRates(attachedLoanOffer)
                            .stream()
                            .map(rate -> Map.<String, Object>of(
                                    "rateInterval",
                                    rate.rateInterval.getDisplayName(),

                                    "value",
                                    rate.rate
                            ))
                            .toList();

            mappedAttachment.put(
                    "loanOffer",
                    Map.of(
                            "loanAmount",
                            attachedLoanOffer.loanAmount.toString(),

                            "interestRates",
                            mappedInterestRates,

                            "loanTerm",
                            attachedLoanOffer.loanTermInMonths
                    )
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
                    mappedAttachment
            );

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
                            "conversation", mappedConversation,
                            "message", mappedMessage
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

    @PostMapping("/{conversationId}/read")
    public ResponseEntity<?> markAsRead(
            @PathVariable Long conversationId,
            @AuthenticationPrincipal String email
    ) {

        try {

            User currentUser =
                    userService.getCurrentUser(email);

            Conversation conversation =
                    conversationService.retrieveConversation(conversationId);

            // VALIDATE USER IS PART OF CONVERSATION
            boolean isOwner1 =
                    conversation.owner1.userId.equals(currentUser.userId);

            boolean isOwner2 =
                    conversation.owner2.userId.equals(currentUser.userId);

            if (!isOwner1 && !isOwner2) {
                throw new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "Not part of this conversation."
                );
            }

            // MARK MESSAGES AS READ (you implement this)
            messageService.markConversationAsRead(
                    conversation,
                    currentUser
            );

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "conversationId", conversationId,
                            "isUnread", false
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
