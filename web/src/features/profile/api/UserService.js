import axios from "axios";



export async function fetchCurrentUser() {
    return axios.get(
        "http://localhost:8080/api/users/me", 
        {
            withCredentials: true
        }
    );
} 

export async function uploadUserPhoto(formData) {
    return axios.post(
        "http://localhost:8080/api/users/photo",
        formData,
        {
            withCredentials: true
        }
    );
}