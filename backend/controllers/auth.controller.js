const User = require('../models/user.model');
const Session = require('../models/session.model');
const helper = require('../lib/helper');
const join = require('joi');
const bcrypt = require('bcrypt');
const jwToken =require ('../lib/jwt');
const generator = require('generate-password');
const passwordValidator = require('password-validator');
const AuthController = {};

//Password schema
const schema= new passwordValidator();
schema
    .is().min(8)
    .is().max(100)
    .has().uppercase()
    .has().lowercase()
    .has().digits()
    .has().symbols()
    .has().not().spaces();

//Generar contraseña
const generatePassword = () => {
    return generator.generate({
        length: 10,
        numbers: true
    });
};

//Crear usuario
AuthController.signUp = async (req, res) => {
    try {
        const {firstName, lastName, email, password} = req.body;
        console.log(firstName, lastName, email, password);
        //Validar contraseña
        if (!schema.validate(password)) {
            return res.status(400).json({msg: 'La contraseña no es válida'});
        }
        //Crear usuario
        const user = new User({
            firstName,
            lastName,
            email,
            password: await helper.encryptPassword(password)
        });
        await user.save();
        const token= jwToken.createToken(user._id);
        res.cookie('token', token);
        res.json({
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({msg: 'Error al crear el usuario'});
    }
}

//Iniciar sesión
AuthController.login = async (req, res) => {
    try {
        const {email, password} = req.body;
        const userFound = await User.findOne({email});
        if (!userFound) {
            return res.status(400).json({msg: 'Usuario no encontrado'});
        }
        const validPassword = await bcrypt.compare(password, userFound.password);
        if (!validPassword) {
            return res.status(400).json({msg: 'Contraseña incorrecta'});
        }
        const token = jwToken.createToken(userFound._id);
        res.cookie('token', token);
        res.json({
            id: userFound._id,
            firstName: userFound.firstName,
            lastName: userFound.lastName,
            email: userFound.email,
            createdAt: userFound.createdAt,
            updatedAt: userFound.updatedAt,
            token
        });
    }catch(err){
        console.error(err);
        res.status(500).json({msg: 'Error al iniciar sesión'});
    }
}

//Cerrar sesión
AuthController.logout = async (req, res) => {
    try {
        // Operación asíncrona para eliminar la sesión del usuario de la base de datos
        //OJO REVISAR DESDE LA SIGUIENTE HASTA await Session.deleteOne(userId._id );
        //await Session.deleteOne({ userId: req.user._id });
        const userId= req.body;
        await Session.deleteOne(userId._id );

        // Eliminar el token de autenticación (cookie en este caso)
        res.clearCookie('token');
        
        res.status(200).json({ message: 'Logout exitoso' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error al realizar logout' });
    }
}

AuthController.profile = async (req, res) => {
    const userFound = await User.findById(req.user.id);
    if (!userFound) {
        return res.status(400).json({msg: 'Usuario no encontrado'});
    }

    return res.json({
        id: userFound._id,
        firstName: userFound.firstName,
        lastName: userFound.lastName,
        email: userFound.email,
        createdAt: userFound.createdAt,
        updatedAt: userFound.updatedAt
    });
}

module.exports = AuthController;