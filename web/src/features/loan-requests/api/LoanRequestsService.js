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