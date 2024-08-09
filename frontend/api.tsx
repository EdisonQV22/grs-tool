import axios from "axios";

export const API_URL = process.env.NEXT_PUBLIC_API_URL;
const getToken = () => {
    if (typeof window !== 'undefined') {
        const token= localStorage.getItem('token');
        console.log('token en api:',token);
        return token;
    }
    return null;
};
const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
    headers:{
         //'Authorization': 'Bearer ' + getToken(),
        'Authorization': `Bearer  ${getToken()}`,
    },
    
    });

export const getUserProjects =async () =>{
    const response= await api.get('/projects/user',{
        withCredentials: true
    });
    return response.data;
}
export default api;