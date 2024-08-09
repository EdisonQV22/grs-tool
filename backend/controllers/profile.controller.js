const User = require("../models/user.model");
const profileController = {};
const helper = require("../lib/helper");
const passwordGenerator = require("generate-password");
const nodemailer = require("nodemailer");
require("dotenv").config();
const generateEmailTemplate = require("../templates/newPasswordEmail");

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
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    // user: process.env.EMAIL_USER,
    // pass: process.env.EMAIL_PASS,
    user: 'req.management.unl@gmail.com',
    pass:'xhic sosz xgbp afxu',
  },
});

async function sendPasswordEmail(to, subject, emailHtml) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: to,
    subject: subject,
    html: emailHtml,
  };
  try {
    let info= await transporter.sendMail(mailOptions);
    console.log('Correoooo enviado: %s', info.messageId)
  } catch (error) {
    console.error('Error al enviar el correo: ',error);
  }
  
}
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
    const userId = req.user.id;
    const { password } = req.body;
    console.log("newPass: ", password);
    // Buscar al usuario por su ID
    const account = await User.findById(userId);
    if (!account) {
      return res.status(404).send({ message: "No se encontró la cuenta" });
    }

    const hash = await helper.encryptPassword(password);

    // Actualizar la contraseña en la base de datos
    await User.findByIdAndUpdate(userId, { password: hash });
    // Renderizar plantilla de email de la nueva contraseña
    const emailHTML = generateEmailTemplate(password);

    // Enviar email con la nueva contraseña
    await sendPasswordEmail(account.email, "Nueva contraseña", emailHTML);
    //await sendEmail(account.email, "Nueva contraseña", emailHTML);
    return res
      .status(200)
      .send({ msg: "La contraseña ha sido actualizada correctamente" });
  } catch (error) {
    console.error("Error al actualizar la contraseña:", error);
    return res.status(500).send({ msg: "Error al actualizar la contraseña" });
  }
};

//Restablecer contraseña de usuario - sin inicio de sesión
profileController.forgotPassword = async (req, res) => {
  const { email } = req.body;
  console.log('email recibido: ', email);
  try {
    console.log('Buscando email: ', email);
    const user = await User.findOne({ email });
    console.log('Usuario encontrado: ', user);
    if (!user) {
      return res
        .status(404)
        .send({ msg: "No se encontró la cuenta con ese correo" });
    }
    // Generar una nueva contraseña aleatoria y encriptarla
    console.log('Generando nueva contraseña');
    const newPassword = generateRandomPassword();
    console.log('Nueva contraseña generada: ', newPassword);
    console.log('Encriptando contraseña: ');
    const hash = await helper.encryptPassword(newPassword);
    if (!hash) {
      console.log('error al encriptar la nueva contraseña');
      return res
        .status(500)
        .send({ msg: "Error al encriptar la nueva contraseña" });
    }
    console.log('contraseña encriptada correctamente');
    // Actualizar la contraseña en la base de datos
    console.log('Actualizando contraseña en la base de datos ');
    user.password = hash;
    try {
      await user.save();  
    } catch (dbError) {
      console.error('Error al guardar el usuario en la base de datos:', dbError);
      return res.status(500).json({ msg: 'Error al actualizar la contraseña' }); 
    }
    console.log('contraseña actualizada');
    // Generar plantilla de correo y enviar correo
    console.log('generando plantilla de correo');
    const emailHtml = generateEmailTemplate(newPassword);
    try {
      await sendPasswordEmail(user.email, "Nueva contraseña generada", emailHtml);  
    } catch (emailError) {
      console.error('Error al enviar el correo:', emailError);
      return res.status(500).json({ msg: 'Error al enviar el correo' });
    }
    console.log('Correo enviado');
    return res
      .status(200)
      .send({ msg: "Se ha enviado un correo con la nueva contraseña" });
  } catch (error) {
    console.error(
      "Error al solicitar el restablecimiento de contraseña:",
      error
    );
    return res
      .status(500)
      .send({ msg: "Error al solicitar el restablecimiento de contraseña" });
  }
};

//Actualizar perfil de usuario
profileController.updateProfile = async (req, res) => {
  try {
    const { id } = req.user;
    const { email_2, phone, bornDate } = req.body;
    const userUpdated = await User.findByIdAndUpdate(
      id,
      { $set: { email_2, phone, bornDate } },
      { new: true }
    );
    res.json({
      status: "Profile update",
      user: userUpdated,
    });
  } catch (error) {
    console.log("error al actualizar el perfil del usuario ", error);
  }
};

//FUNCION DE PRUEBA-TEST DE CORRREOS
profileController.testEmail = async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).send({ msg: "Usuario no encontrado" });
    }

    // Generar una nueva contraseña
    const newPassword = generateRandomPassword();

    // Generar la plantilla de correo electrónico con la nueva contraseña
    const emailHtml = generateEmailTemplate(newPassword);

    // Enviar correo electrónico al usuario con la nueva contraseña
    await sendPasswordEmail(
      "edisonquizhpe@gmail.com",
      "Prueba de nueva contraseña",
      emailHtml
    )
      .then(() => {
        return res
          .status(200)
          .send({ msg: "Correo de prueba enviado con éxito" });
      })
      .catch((err) => {
        console.log(err);
        return res
          .status(500)
          .send({ msg: "Error al enviar el correo electrónico" });
      });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .send({ msg: "Error al realizar la prueba de correo electrónico" });
  }
};

//Comprobar limite de cambios de contraseña
profileController.checkPasswordChangeLimit = async (req, res) => {
  try {
    const userId = req.user.id; // Extraer el ID del usuario del token
    const account = await User.findById(userId);
    if (!account) {
      return res.status(404).send({ message: "No se encontró la cuenta" });
    }

    const lastChange = account.passwordChanges.lastChange;
    const count = account.passwordChanges.count;
    const now = new Date();
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(now.getMonth() - 1);
    console.log("Limted", lastChange);
    console.log("Count", count);
    if (lastChange > oneMonthAgo && count >= 2) {
      return res.json({
        limitReached: true,
      });
    } else {
      return res.json({
        limitReached: false,
      });
    }
  } catch (error) {
    console.error(
      "Error al verificar el límite de cambios de contraseña:",
      error
    );
    return res
      .status(500)
      .send({ msg: "Error al verificar el límite de cambios de contraseña" });
  }
};

module.exports = profileController;
