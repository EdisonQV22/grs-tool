const User = require('../models/user.model');
const userController = {};

//Obtener todos los usuarios
userController.getUsers = async (req, res) => {
    try{
    const users = await User.find();
    res.json(users);
    }catch(err){
        console.error(err);
        res.status(500).json({msg:'Error al obtener los usuarios'});
    }
};

//Obtener un usuario
// userController.getUser = async (req, res) => {
//     try{
//         const user = await User.findById(req.params.id);
//         res.json(user);
//         if(!user){
//             return res.status(404).json({msg:'Usuario no encontrado'});
//         }
//     }catch(err){
//         console.error(err);
//         res.status(500).json({msg:'Error al obtener el usuario'});
//     }
// };

//Buscar usuario por email
userController.searchUser = async (req, res) => {
    try{
        const searchTerm = req.params.searchTerm;
        const users = await User.find({
            $or:[
                {email: { $regex: searchTerm, $options: 'i' }},
                {firstName: { $regex: searchTerm, $options: 'i' }},
                {lastName: { $regex: searchTerm, $options: 'i' }}
            ]
        })
        res.json(users);
    }catch(err){
        console.error(err);
        res.status(500).json({msg:'Error al obtener el usuario'});
    }
}

//Obtener perfil de usuario
userController.getProfile = async (req, res) => {
    try {
        console.log('estoy en get profile');
        const userId = req.user.id; // Obtener el ID del usuario desde el token decodificado
        const user = await User.findById(userId).select('-password'); // Excluir el campo de contraseña por seguridad
        if (!user) {
            return res.status(404).json({ msg: 'Usuario no encontrado' });
        }
        res.json(user);
        
    } catch (err) {
        console.log('EROR EN GET PROFILE');
        console.error('Error al obtener el perfil del usuario:', err);
        res.status(500).json({ msg: 'Error al obtener el perfil del usuario' });
    }
};

module.exports = userController;