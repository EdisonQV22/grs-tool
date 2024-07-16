const User = require("../models/user.model");
const profileController = {};
const helper = require("../lib/helper");
const passwordGenerator = require("generate-password");
const nodemailer = require("nodemailer");
require('dotenv').config();
const generateEmailTemplate = require('../templates/newPasswordEmail');

//Generar nueva contraseña
function generateRandomPassword() {
  return passwordGenerator.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    excludeSimilarCharacters: true,
  });
}

//Configuración de nodemailer
const transporter = nodemailer.createTransport({
  host:'smtp.gmail.com',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  
});

//Enviar nueva contraseña al correo del usuario
function sendEmail(to, subject, emailHtml) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: to,
    subject: subject,
    html: emailHtml,
  };
  return transporter.sendMail(mailOptions);
}

//Generar nueva contraseña de usuario - desde perfil
profileController.updatePassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { oldPassword } = req.body;
    // console.log('old password', oldPassword);
    // Buscar al usuario por su ID
    const account = await User.findById(id);
    if (!account) {
      return res.status(404).send({ message: 'No se encontró la cuenta' });
    }
    // Verificar la contraseña anterior
    const isMatch = await helper.matchPassword(oldPassword, account.password);
    console.log('account pass', account.password);
    if (!isMatch) {
      return res.status(400).send({ message: 'La contraseña anterior no es válida' });
    }
    // Generar nueva contraseña aleatoria y encriptarla
    const newPassword = generateRandomPassword(); // Implementa esta función según tus necesidades
    const hash = await helper.encryptPassword(newPassword);

    // Actualizar la contraseña en la base de datos
    await User.findByIdAndUpdate(id, { password: hash });

    // Renderizar plantilla de email de la nueva contraseña
    const emailHTML = generateEmailTemplate(newPassword);

    // Enviar email con la nueva contraseña
    await sendEmail(account.email, "Nueva contraseña", emailHTML);

    return res.status(200).send({ msg: 'La contraseña ha sido actualizada correctamente' });
  } catch (error) {
    console.error('Error al actualizar la contraseña:', error);
    return res.status(500).send({ msg: 'Error al actualizar la contraseña' });
  }
};

//Restablecer contraseña de usuario - sin inicio de sesión
profileController.forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).send({ msg: 'No se encontró la cuenta con ese correo' });
    }
    // Generar una nueva contraseña aleatoria y encriptarla
    const newPassword = generateRandomPassword();
    const hash = await helper.encryptPassword(newPassword);

    // Actualizar la contraseña en la base de datos
    user.password = hash;
    //Actualizar contador y fecha de ultimo cambio de contraseña
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

    if (user.passwordChanges.lastChange < oneMonthAgo) {
      user.passwordChanges.count = 1;
      user.passwordChanges.lastChange = new Date();
    } else {
      user.passwordChanges.count += 1;
      user.passwordChanges.lastChange = new Date();
    }
    await user.save();

    // Generar plantilla de correo y enviar correo
    const emailHtml = generateEmailTemplate(newPassword);

    await sendEmail(user.email, 'Nueva contraseña generada', emailHtml);

    return res.status(200).send({ msg: 'Se ha enviado un correo con la nueva contraseña' });
  } catch (error) {
    console.error('Error al solicitar el restablecimiento de contraseña:', error);
    return res.status(500).send({ msg: 'Error al solicitar el restablecimiento de contraseña' });
  }
};

//Actualizar perfil de usuario
profileController.updateProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const user = {
      email_2: req.body.email_2,
      phone: req.body.phone,
      bornDate: req.body.bornDate,
    };
    await User.findByIdAndUpdate(id, { $set: user }, { new: true });
    res.json({
      status: "Profile update",
    });
  } catch (error) {}
};



//FUNCION DE PRUEBA-TEST DE CORRREOS
profileController.testEmail = async (req, res) => {
  try {
    
    const userId = req.params.id;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).send({ msg: 'Usuario no encontrado' });
    }

    // Generar una nueva contraseña
    const newPassword = generateRandomPassword();

    // Generar la plantilla de correo electrónico con la nueva contraseña
    const emailHtml = generateEmailTemplate(newPassword);

    // Enviar correo electrónico al usuario con la nueva contraseña
    sendEmail('edisonquizhpe@gmail.com', 'Prueba de nueva contraseña', emailHtml)
      .then(() => {
        return res.status(200).send({ msg: 'Correo de prueba enviado con éxito' });
      })
      .catch(err => {
        console.log(err);
        return res.status(500).send({ msg: 'Error al enviar el correo electrónico' });
      });
  } catch (error) {
    console.log(error);
    return res.status(500).send({ msg: 'Error al realizar la prueba de correo electrónico' });
  }
};

//Obtener perfil de usuario
profileController.getUser = async(req, res) =>{

};

//Comprobar limite de cambios de contraseña
profileController.checkPasswordChangeLimit = async (req, res) => {
  try {
    const userId = req.user.id; // Extraer el ID del usuario del token
    const account = await User.findById(userId);
    if (!account) {
      return res.status(404).send({ message: 'No se encontró la cuenta' });
    }

    const lastChange = account.passwordChanges.lastChange;
    const count = account.passwordChanges.count;
    const now = new Date();
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(now.getMonth() - 1);
    console.log('Limted',lastChange);
    console.log('Count', count);
    if (lastChange > oneMonthAgo && count >=2) {
      return res.json({
        limitReached:true
      });
    }else{
      return res.json({
        limitReached:false
      });
    }
  } catch (error) {
    console.error('Error al verificar el límite de cambios de contraseña:', error);
    return res.status(500).send({ msg: 'Error al verificar el límite de cambios de contraseña' });
  }
};

module.exports = profileController;
