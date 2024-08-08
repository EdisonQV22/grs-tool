const User = require("../models/user.model");
const Session = require("../models/session.model");
const helper = require("../lib/helper");
const join = require("joi");
const bcrypt = require("bcrypt");
const jwToken = require("../lib/jwt");
const generator = require("generate-password");
const passwordValidator = require("password-validator");
const UserRole = require("../models/userRole.model");
const AuthController = {};

const schema = new passwordValidator();
schema
  .is()
  .min(8)
  .is()
  .max(100)
  .has()
  .uppercase()
  .has()
  .lowercase()
  .has()
  .digits()
  .has()
  .symbols()
  .has()
  .not()
  .spaces();

//Crear usuario
AuthController.signUp = async (req, res) => {
  const { firstName, lastName, email} = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "El correo electrónico ya está en uso" });
    }
    let role= await UserRole.findOne({name: 'gestor del proyecto'});
    //Creación del nuevo usuario
    const user = new User({
      firstName,
      lastName,
      email,
      userRole: role,
      email_2: '',
      phone: '',
      bornDate:''
    });

    await user.save();
    const token = jwToken.createToken(user._id);
    //res.cookie("token", token);
    res.cookie('token', token, {
      httpOnly: true,
      secure: true, // Solo para HTTPS
      sameSite: 'None', // Permitir el envío de cookies entre diferentes sitios
      domain: '.vercel.app' // Configura el dominio adecuado
  });
    res.status(201).json({
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al crear el usuario" });
  }
};

//Iniciar sesión
AuthController.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userFound = await User.findOne({ email });
    if (!userFound) {
      return res.status(400).json({ msg: "Usuario no encontrado" });
    }
    const validPassword = await bcrypt.compare(password, userFound.password);
    if (!validPassword) {
      return res.status(400).json({ msg: "Contraseña incorrecta" });
    }
    const token = jwToken.createToken(userFound._id);
    //res.cookie("token", token);
    res.cookie('token', token, {
      httpOnly: true,
      secure: true, // Solo para HTTPS
      sameSite: 'None', // Permitir el envío de cookies entre diferentes sitios
      domain: '.vercel.app' // Configura el dominio adecuado
  });
    res.json({
      id: userFound._id,
      firstName: userFound.firstName,
      lastName: userFound.lastName,
      email: userFound.email,
      createdAt: userFound.createdAt,
      updatedAt: userFound.updatedAt,
      token,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error al iniciar sesión" });
  }
};

//Cerrar sesión
AuthController.logout = async (req, res) => {
  try {
    // Operación asíncrona para eliminar la sesión del usuario de la base de datos
    //OJO REVISAR DESDE LA SIGUIENTE HASTA await Session.deleteOne(userId._id );
    //await Session.deleteOne({ userId: req.user._id });
    const userId = req.body;
    await Session.deleteOne(userId._id);

    // Eliminar el token de autenticación (cookie en este caso)
    res.clearCookie("token");

    res.status(200).json({ message: "Logout exitoso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al realizar logout" });
  }
};

AuthController.profile = async (req, res) => {
  const userFound = await User.findById(req.user.id);
  if (!userFound) {
    return res.status(400).json({ msg: "Usuario no encontrado" });
  }

  return res.json({
    id: userFound._id,
    firstName: userFound.firstName,
    lastName: userFound.lastName,
    email: userFound.email,
    createdAt: userFound.createdAt,
    updatedAt: userFound.updatedAt,
  });
};

//Verificar email
AuthController.checkEmailExists = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user) {
      return res.status(200).json({ exists: true });
    } else {
      return res.status(200).json({ exists: false });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error al verificar el correo electrónico" });
  }
};


module.exports = AuthController;
