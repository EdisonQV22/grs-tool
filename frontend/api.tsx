import axios from "axios";

export const API_URL = process.env.NEXT_PUBLIC_API_URL;

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true,
    });

export const getUserProjects =async () =>{
    const response= await api.get('/projects/user',{
        withCredentials: true
    });
    return response.data;
}
export default api;