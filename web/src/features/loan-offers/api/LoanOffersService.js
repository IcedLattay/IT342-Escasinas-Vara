import axios from "axios";



export async function createLoanOffer(loanOfferData) {
    return axios.post(
        "http://localhost:8080/api/loan-offers/create",
        loanOfferData,
        {
            headers: {
                "Content-Type": "application/json",
            },
            withCredentials: true,
        }
    );
}

export async function fetchMyOffersMade(page, size) {
    return axios.get(
        `http://localhost:8080/api/loan-offers/me?page=${page}&size=${size}`,
        {
            withCredentials: true
        }
    );
}

export async function fetchLoanOffers(page, size) {
    return axios.get(
        `http://localhost:8080/api/loan-offers?page=${page}&size=${size}`,
        {
            withCredentials: true
        }
    );
} 

export async function fetchLoanOfferDetails(loanOfferId) {
    return axios.get(
        `http://localhost:8080/api/loan-offers/${loanOfferId}`,
        {
            withCredentials: true
        }
    );
}

export async function fetchOfferMadeAndItsRequests(loanOfferId) {
    return axios.get(
        `http://localhost:8080/api/loan-offers/requests/${loanOfferId}`,
        {
            withCredentials: true
        }
    );
}