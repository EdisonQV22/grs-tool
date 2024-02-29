const User = require('../models/user.model');
const Session = require('../models/session.model');
const helper = require('../lib/helper');
const join = require('joi');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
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
        //Validar contraseña
        if (!schema.validate(password)) {
            return res.status(400).json({msg: 'La contraseña no es válida'});
        }
        //Crear usuario
        const hashedPassword = await helper.encryptPassword(password);
        const user = new User({
            firstName,
            lastName,
            email,
            password: await helper.encryptPassword(password)
        });
        await user.save();
        res.json({msg: 'Usuario creado exitosamente'});
    } catch (error) {
        console.error(error);
        res.status(500).json({msg: 'Error al crear el usuario'});
    }
}

//Iniciar sesión
AuthController.login = async (req, res) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if (!user) {
            return res.status(400).json({msg: 'Usuario no encontrado'});
        }
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(400).json({msg: 'Contraseña incorrecta'});
        }

        //Crear token
        const token = jwt.sign({
            id: user._id,
            admin: user.admin
        }, process.env.TOKEN_SECRET);
        //Crear sesión
        const session = new Session({
            userID: user._id,
            token
        });
        await session.save();

        res.json({token});
    }catch(err){
        console.error(err);
        res.status(500).json({msg: 'Error al iniciar sesión'});
    }

//Cerrar sesión
AuthController.logout = async (req, res) => {
        try {
            const token = req.header('auth-token');
            const session = await Session.findOneAndDelete({token});
        }catch(err){
            console.error(err);
            res.status(500).json({msg: 'Error al cerrar sesión'});
        }
    }
};

module.exports = AuthController;