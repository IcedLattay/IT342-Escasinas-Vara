// hooks/useMessages.js
import { useState, useCallback, useContext, useRef, useEffect } from "react";
import { MOCK_CONVERSATIONS, YOU } from "../utils/mockData";
import { 
  fetchConversations, 
  markConversationAsRead, 
  sendMessage as sendMessageRequest, 
  createConversation, 
  fetchConversationsMessages
} from "../api/MessagesService"; 
import { AuthContext } from "../../../security/AuthContext";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

/**
 * Central state hook for the messages page.
 *
 * CONVERSATIONS shape (array, not object — order matters for the list):
 * [{ id, otherUser, hasOngoingLoan, isUnread, messages }]
 *
 * Keeping it as an array lets us reorder easily when new messages arrive.
 * When you wire up the backend, replace MOCK_CONVERSATIONS with an API fetch.
 */
export function useMessages() {
  const { user } = useContext(AuthContext);

  const [conversations, setConversations] = useState([]);
  const [activeConvoId, setActiveConvoId] = useState(null);
  
  const currentUser = user ? { id: user.id, name: `${user.firstname} ${user.lastname}` } : null;

  const stompClientRef = useRef(null);
  const activeConvoIdRef = useRef(activeConvoId);
  const subscriptionRef = useRef(null);

  // Derived: the full convo object for the open chat
  const activeConvo = conversations.find((c) => c.id === activeConvoId) ?? null;
  const previewConvos = conversations.map(c => ({
    id: c.id,
    isUnread: c.isUnread,
    lastMessage: c.messages?.at(-1)
  }));

  useEffect(() => {
    activeConvoIdRef.current = activeConvoId;
  }, [activeConvoId]);

  useEffect(() => {
    if (!currentUser?.id) return;
    
    const client = new Client({
      webSocketFactory: () => new SockJS("http://localhost:8080/api/ws"),
      onConnect: () => {
        console.log("WebSocket connected");
        subscribe(); // 👈 move subscription here
      },
    });
  
    client.activate();
    stompClientRef.current = client;
  
    return () => {
      subscriptionRef.current?.unsubscribe();
      client.deactivate();
    };
  }, []);

  function subscribe() {
    console.log("🧠 SUBSCRIBE CALLED");
    const client = stompClientRef.current;
    if (!client || subscriptionRef.current) return;
  
    subscriptionRef.current = client.subscribe(
      `/topic/conversations/${currentUser.id}`,
      onMessage
    );
  }

  function onMessage(frame) {
    console.log("🔥 MESSAGE FIRED");
    const incoming = JSON.parse(frame.body);
  
    const message = incoming.message;
    const conversationId = incoming.conversationId;
  
    const normalized = {
      ...message,
      sender: message.senderId,
      ts: new Date(message.timestamp).getTime(),
      status: "sent"
    };
  
    if (normalized.sender === currentUser?.id) return;
  
    setConversations((prev) => {
  
      const updated = prev.map((c) => {
        if (c.id !== conversationId) return c;
  
        const isActive =
          activeConvoIdRef.current === conversationId;
  
  
        return {
          ...c,
          messages: [...c.messages, normalized],
          isUnread: !isActive ? true : c.isUnread
        };
      });
  
      return updated;
    });
  }

  // idk what description to pput
  // useEffect(() => {
  //   async function getUnreadConvosCount() {
  //     try {
  //       const res = await getUnreadConvosCountApi();

  //       setUnreadConverastionsCount(res.data.data);

  //     } catch (err) {
  //       console.log(err);
  //     }
  //   }
  // }, [])








  // ── Get & set conversations ───────────────────────────────────────────────────
  const getConvosOnMount = useCallback(async () => {
    try {
      const res = await fetchConversations();

      const fetchedConvos = res.data.data.conversations;

      console.log("Conversations Data!" ,fetchedConvos);

      const normalized = fetchedConvos.map(convo => {
        return {
          ...convo,
          messages: null
        };
      });

      setConversations(normalized);
    } catch (err) {
      console.log(err);
    } finally {

    }
  }, []);
 





  // ── Get & set conversations messages ───────────────────────────────────────────────────
  const getConvosMessagesOnMount = useCallback(async () => {
    try {
      const res = await fetchConversationsMessages();

      const fetchedConversationsData = res.data.data.conversations;

      console.log("Conversations with messages!", fetchedConversationsData);

      const messagesByConversation = new Map(
        fetchedConversationsData.map(c => [
          c.conversationId,
          c.messages.map(m => ({
            ...m,
            sender: m.senderId,
            ts: new Date(m.timestamp).getTime()
          }))
        ])
      );

      setConversations(prev =>
        prev.map(convo => ({
          ...convo,
          messages: messagesByConversation.get(convo.id) ?? []
        }))
      );
    } catch (err) {
      console.log(err);
    } finally {

    }
  }, []);





  // ── Open a conversation ───────────────────────────────────────────────────
  // When user clicks a convo, mark it as read and set it active.
  const openConvo = useCallback(async (convoId) => {
  
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === convoId) {
          return { ...c, isUnread: false };
        }
        return c;
      })
    );
  
    setActiveConvoId(convoId);
  
    try {
      await markConversationAsRead(convoId);
    } catch (err) {
      console.error(err);
    }
  
  }, []);







  // ── Send a message ────────────────────────────────────────────────────────
  // 1. Optimistically appends with status "pending"
  // 2. Moves the conversation to the top of the list
  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || !activeConvoId) return;

    const tempId = `temp_${Date.now()}`;
    const newMsg = {
      id: tempId,
      sender: currentUser.id,
      text: text.trim(),
      ts: new Date().getTime(),
      status: "pending",
    };

    // Optimistic append + bubble convo to top
    setConversations((prev) => {
      const updated = prev.map((c) =>
        c.id === activeConvoId
          ? { ...c, messages: [...c.messages, newMsg] }
          : c
      );
      return bubbleToTop(updated, activeConvoId);
    });

    try {

      const response = await sendMessageRequest({
        conversationId: activeConvoId,
        text: text.trim()
      });
    
      const savedMessage =
        response.data.data.message;

      const normalizedMessage = {
        ...savedMessage,
        sender: savedMessage.senderId,
        ts: new Date(savedMessage.timestamp).getTime()
      };
    
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeConvoId
            ? {
                ...c,
    
                messages: c.messages.map((m) =>
                  m.id === tempId
                    ? normalizedMessage
                    : m
                )
              }
            : c
        )
      );
    
    } catch {
    
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeConvoId
            ? {
                ...c,
    
                messages: c.messages.map((m) =>
                  m.id === tempId
                    ? { ...m, status: "failed" }
                    : m
                )
              }
            : c
        )
      );
    }
  }, [activeConvoId, currentUser]);






  // ── Retry a failed message ────────────────────────────────────────────────
  const retryMessage = useCallback(async (tempId, text) => {
    if (!activeConvoId) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConvoId
          ? { ...c, messages: c.messages.map((m) => m.id === tempId ? { ...m, status: "pending" } : m) }
          : c
      )
    );
    // TODO: same fetch logic as sendMessage, reusing tempId
  }, [activeConvoId]);






  // ── Create a new conversation (from a post button) ────────────────────────
  const startConversation = useCallback(async (loanOfferId) => {
    try {
  
      const response = await createConversation(loanOfferId);
  
      const convo = response.data.data.conversation;
      const message = response.data.data.message;
  
      const normalizedMessage = {
        ...message,
        sender: message.senderId,
        ts: new Date(message.timestamp).getTime()
      };

      setConversations((prev) => {
  
        const existingConvoIndex =
          prev.findIndex((c) => c.id === convo.id);
  
        // EXISTING CONVERSATION
        if (existingConvoIndex !== -1) {
  
          const updated = [...prev];
  
          updated[existingConvoIndex] = {
            ...updated[existingConvoIndex],
  
            messages: [
              ...updated[existingConvoIndex].messages,
              normalizedMessage
            ]
          };
  
          return bubbleToTop(updated, convo.id);
        }
  
        // NEW CONVERSATION
        return [
          {
            ...convo,
            messages: [normalizedMessage]
          },
  
          ...prev
        ];
      });
  
      setActiveConvoId(convo.id);
  
    } catch (err) {
      console.error(err);
    }
  }, [currentUser]);






  // ── Simulate incoming message (for testing without backend) ───────────────
  // Call this to fake the other person sending a message.
  // Marks convo as unread (unless it's already open) and bubbles it to top.
  const simulateIncoming = useCallback((convoId, text) => {
    const incomingMsg = {
      id: `incoming_${Date.now()}`,
      sender: convoId,           // the other user's id
      text,
      ts: Date.now(),
      status: "sent",
    };

    setConversations((prev) => {
      const updated = prev.map((c) =>
        c.id === convoId
          ? {
              ...c,
              messages: [...c.messages, incomingMsg],
              // Only mark unread if this convo isn't currently open
              isUnread: activeConvoId !== convoId,
            }
          : c
      );
      return bubbleToTop(updated, convoId);
    });
  }, [activeConvoId]);

  return {
    conversations,
    activeConvoId,
    activeConvo,
    currentUser,
    getConvosOnMount,
    getConvosMessagesOnMount,
    openConvo,
    sendMessage,
    retryMessage,
    startConversation,
    simulateIncoming,
  };
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Moves a conversation to the top of the list by id. */
function bubbleToTop(convos, convoId) {
  const index = convos.findIndex((c) => c.id === convoId);
  if (index <= 0) return convos;
  const updated = [...convos];
  const [target] = updated.splice(index, 1);
  return [target, ...updated];
}