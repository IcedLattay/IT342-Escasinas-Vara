import axios from "axios";



export async function request(requestFormData) {
    return axios.post(
        "http://localhost:8080/api/loan-requests/create",
        requestFormData,
        {
            headers: {
                "Content-Type": "application/json",
            },
            withCredentials: true,
        }
    )
}

export async function updateRequestDetails(requestFormData) {
    return axios.post(
        "http://localhost:8080/api/loan-requests/update",
        requestFormData,
        {
            headers: {
                "Content-Type": "application/json",
            },
            withCredentials: true,
        }
    )
}

export async function fetchRequestsMade(page, size) {
    return axios.get(
        `http://localhost:8080/api/loan-requests?page=${page}&size=${size}`,
        {
            withCredentials: true
        }
    );
}

export async function fetchRequestMade(loanRequestId) {
    return axios.get(
        `http://localhost:8080/api/loan-requests/${loanRequestId}`,
        {
            withCredentials: true
        }
    );
}

export async function declineRequest(loanRequestId) {
    return axios.post(
        `http://localhost:8080/api/loan-requests/decline/${loanRequestId}`,
        null,
        {
            withCredentials: true
        }
    );
}

export async function acceptRequest(loanRequestId) {
    return axios.post(
        `http://localhost:8080/api/loan-requests/accept/${loanRequestId}`,
        null,
        {
            withCredentials: true
        }
    );
}