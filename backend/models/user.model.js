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
    host:'smtp.gmail.com',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    
});

//Funcion para enviar correo
function sendEmail(to, subject, emailHtml) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: to,
    subject: subject,
    html: emailHtml,
  };
  return transporter.sendMail(mailOptions);
}

var userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required:false },
    passwordChanges: {
      count: { type: Number, default: 0 },
      lastChange: { type: Date, default: null },
    },
    admin: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

userSchema.methods.joiValidate = (obj) => {
  let schema = joi.object({
    firstName: joi.string().required(),
    lastName: joi.string().required(),
    email: joi
      .string()
      .email()
      .required()
      .regex(/^[a-z0-9._%+-]+\@(unl.edu.ec)$/),
    admin: joi.boolean().default(false),
  });
  return schema.validate(obj);
};

//Middleware para enviar la contraseña al correo del usuario
userSchema.pre("save", async function (next) {
  if (this.new) {
    const password = generateRandomPassword();
    this.password = password();
    const newPassword = generateRandomPassword(); // Implementa esta función según tus necesidades
    // Renderizar plantilla de email de la nueva contraseña
    const emailHTML = generateEmailTemplate(newPassword);
    await sendEmail(account.email, "Nueva contraseña", emailHTML);
    return res.status(200).send({ msg: 'La contraseña ha sido actualizada correctamente' });
  }
  next();
});

module.exports = mongoose.model("User", userSchema);
