import axios from "axios";


export async function fetchLoansIssued(page, size) {
    return axios.get(
        `http://localhost:8080/api/loans/issued?page=${page}&size=${size}`,
        {
            withCredentials: true
        }
    );
}

export async function fetchLoan(loanId) {
    return axios.get(
        `http://localhost:8080/api/loans/${loanId}`,
        {
            withCredentials: true
        }
    );
}


export async function fetchMyLoans(page, size) {
    return axios.get(
        `http://localhost:8080/api/loans/me?page=${page}&size=${size}`,
        {
            withCredentials: true
        }
    );
}

export async function payInstallment(loanId, paymentFormData) {
    return axios.post(
        `http://localhost:8080/api/loans/pay-installment/${loanId}`,
        paymentFormData,
        {
            withCredentials: true
        }
    );
}