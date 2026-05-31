// services/MessagesService.js
import axios from "axios";

const BASE = "http://localhost:8080/api";

export async function fetchConversations() {
    return axios.get(`${BASE}/conversations/me`, {
        withCredentials: true
    });
}

export async function fetchConversationsMessages() {
    return axios.get(`${BASE}/conversations/messages/me`, {
        withCredentials: true
    });
}

export async function markConversationAsRead(conversationId) {
    return axios.post(`${BASE}/conversations/${conversationId}/read`, {}, {
        withCredentials: true
    });
}

export async function sendMessage(messageRequest) {
    return axios.post(
        `${BASE}/messages`,
        messageRequest,
        {
            withCredentials: true
        }
    );
}

export async function createConversation(loanOfferId) {
    return axios.post(`${BASE}/conversations`, {
        loanOfferId
    }, {
        withCredentials: true
    });
}