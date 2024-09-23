"use strict";
const mongoose = require("mongoose");
const joi = require("joi");
const nodemailer = require("nodemailer");
const passwordGenerator = require("generate-password");
const helper = require("../lib/helper");
const generateEmailTemplate = require('../templates/newUserPasswordEmail');
require('dotenv').config();

//Se genera una contraseña para el usuario registrado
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

//Se envía un correo con la contraseña del nuevo usuario
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
    // user: 'req.management.unl@gmail.com',
    // pass:'xhic sosz xgbp afxu',
  },
});

async function sendEmail(to, subject, emailHtml) {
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

//Funcion para enviar correo
// async function sendEmail(to, subject, emailHtml) {
//   const mailOptions = {
//     from: process.env.EMAIL_USER,
//     to: to,
//     subject: subject,
//     html: emailHtml,
//   };
//   try {
//     let info= await transporter.sendMail(mailOptions);
//     console.log('Correoooo enviado: %s', info.messageId)
//   } catch (error) {
//     console.error('Error al enviar el correo: ',error);
//   }
// }

var userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required:false },
    email_2: {type:String, required: false},
    phone: {type:String, required: false},
    bornDate: {type: Date, required: false},
    admin: { type: Boolean, default: false },
    userRole: { type: mongoose.Schema.Types.ObjectId, ref: "UserRole", required: false, default: null},
  },
  {
    timestamps: true,
  }
);

userSchema.methods.joiValidate = function(obj) {
  let schema = joi.object({
    firstName: joi.string().required(),
    lastName: joi.string().required(),
    email: joi
      .string()
      .email()
      .required()
      .regex(/^[a-z0-9._%+-]+\@(unl.edu.ec)$/),
    email2:joi
    .string()
    .email()
    .required()
    .regex(/^[a-z0-9._%+-]+\@(unl.edu.ec)$/),
    phone: joi.string(),
    bornDate: joi.string,
    admin: joi.boolean().default(false),
  });
  return schema.validate(obj);
};

//Middleware para enviar la contraseña al correo del usuario
userSchema.pre("save", async function (next) {
  if (this.isNew) {
    const password = generateRandomPassword();
    this.password = await helper.encryptPassword(password); //encripta la contraseña
    // Renderizar plantilla de email de la nueva contraseña
    const emailHTML = generateEmailTemplate(password);
    await sendEmail(this.email, "Nueva contraseña", emailHTML);
  }
  next();
});

module.exports = mongoose.model("User", userSchema);
