import api from '../api'

export default async function handler(req,res){
    const {query} = req.query;
    if(!query){
        res.status(400).json({msg:'Bad request'});
        return;
    
    }
    try{
        const response = await api.get(`/users/search/${query}`);
        const users = response.data;
        res.status(200).json(users);
        }catch(err){
            console.log('error aqui en searchUsers del frontend');
            console.error(err);
            res.status(500).json({msg:'Error al obtener los usuarios'});
        }
}