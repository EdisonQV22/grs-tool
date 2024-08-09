import Cookies from 'js-cookie';

export const setToken =(token)=>{
    Cookies.set('token', token, {expires: 1/96}); //Token expira cada 15 minutos
}
export const getToken = () => {
    const token = Cookies.get('token');
    console.log("Token desde la cookie:", token);
    return Cookies.get('token');
};
export const removeToken =()=>{
    Cookies.remove('token');
}
