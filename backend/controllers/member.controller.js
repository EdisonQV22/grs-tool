"use strict";
const Member = require("../models/member.model");
const nodemailer = require("nodemailer");
const MemberController = {};
const User = require("../models/user.model");
const Project = require("../models/project.model");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const {
  generateInvitationToken,
  sendInvitationEmail,
} = require("../lib/invitation");
const generateInvitationEmailTemplate = require("../templates/invitationTemplateEmail");

//Funcion para envío de correo
const sendEmail = async (to, subject, htmlContent) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: to,
    subject: subject,
    html: htmlContent,
  };

  return transporter.sendMail(mailOptions);
};

//Agregar un miembro a un proyecto con roles
MemberController.addMember = async (req, res) => {
  try {
    const { userId, userRoleId, projectRoleId, projectId } = req.body;
    const user = await User.findById(userId);
    console.log('user ID: ', userId);
    console.log('user: ', user);
    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: "Proyecto no encontrado" });
    }

    const token = generateInvitationToken(
      userId,
      userRoleId,
      projectRoleId,
      projectId
    );
    const projectName = project.name;
    const userEmail = user.email;
    const userName = user.firstName;
    //Enlace de invitación
    const invitationLink = `${process.env.FRONTEND_APP}/accept-invitation/${token}`;
    //Generar correo de invitación
    const emailHtml = generateInvitationEmailTemplate(
      userName,
      projectName,
      invitationLink
    );
    await sendEmail(
      userEmail,
      "Invitación a proyecto | GRS-Computación",
      emailHtml
    );
    res.status(201).json({ message: "Invitación enviado correctamente" });
  } catch (error) {
    console.error("Error al enviar la invitación: ", error);
    res.status(500).json({ message: "Error al enviar la invitación", error });
  }
};

module.exports = MemberController;
