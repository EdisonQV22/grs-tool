"use strict";
const Member = require("../models/member.model");
const nodemailer = require("nodemailer");
const MemberController = {};
const User = require("../models/user.model");
const Project = require("../models/project.model");
const ProjectRole = require("../models/projectRole.model");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const {
  generateInvitationToken,
  sendInvitationEmail,
} = require("../lib/invitation");
const generateInvitationEmailTemplate = require("../templates/invitationTemplateEmail");

//Funcion para envío de correo v1
// async function sendMemberEmail(to, subject, emailHtml) {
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

async function sendMemberEmail(to, subject, emailHtml) {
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
//funcion de correo v2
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
    const { userId, projectRoleId, projectId } = req.body;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: "Proyecto no encontrado" });
    }
    const projectRole= await ProjectRole.findById(projectRoleId);
    if (!projectRole) {
      return res.status(404).json({ message: "Rol de proyecto no encontrado" });
    }
    const token = generateInvitationToken(
      userId,
      projectRoleId,
      projectId,
    );
    // Crear un nuevo documento de miembro/invitación
    const newMember = new Member({
      user: userId,
      project: projectId,
      projectRole: projectRoleId,
      invitationStatus: 'pending', // Puedes ajustar esto según sea necesario
      created_at: new Date(),
    });

    // Guarda el nuevo miembro en la base de datos
    await newMember.save();
    //Datos para enviar en el correo
    const projectName = project.nameProject;
    const userEmail = user.email;
    const userName = user.firstName;
    const projectRoleName = projectRole.name;
    //Enlace de invitación
    const invitationLink = `${process.env.FRONTEND_APP}/projects/members/accepted-invitation?token=${token}`;
    //Generar correo de invitación
    const emailHtml = generateInvitationEmailTemplate(
      userName,
      projectName,
      projectRoleName,
      invitationLink
    );
    await sendMemberEmail(
      userEmail,
      "Invitación a proyecto | ERS TOOL CC",
      emailHtml
    );
    res.status(201).json({ message: "Invitación enviado correctamente" });
  } catch (error) {
    console.error("Error al enviar la invitación: ", error);
    res.status(500).json({ message: "Error al enviar la invitación", error });
  }
};

MemberController.getInvitationsByProject = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    console.log('Project ID:', projectId);
    if (!projectId || !/^[0-9a-fA-F]{24}$/.test(projectId)) {
      return res.status(400).json({ message: 'ID de proyecto inválido' });
    }

    // Obtener los miembros/invitaciones para el proyecto
    const members = await Member.find({ project: projectId })
      .populate('user', 'email')
      .populate('projectRole', 'name')
      .exec();
    console.log('Members found:', members);
    // Formatear las invitaciones
    const formattedInvitations = members.map(member => ({
      userEmail: member.user.email,
      roleName: member.projectRole.name,
      sentDate: member.created_at.toISOString(), // Asegúrate de formatear la fecha según tus necesidades
      status: member.invitationStatus === 'pending' ? 'Pendiente' : member.invitationStatus === 'accepted' ? 'Aceptado' : 'Rechazado'
    }));

    if (formattedInvitations.length === 0) {
      return res.status(404).json({ message: 'No se encontraron invitaciones para el proyecto' });
    }

    res.json(formattedInvitations);
  } catch (error) {
    console.error('Error al obtener las invitaciones:', error);
    res.status(500).json({ message: 'Error al obtener invitaciones', error });
  }
};

MemberController.rejectInvitation = async (req, res) => {
  try {
    const { token } = req.params;
    const decoded = jwt.verify(token, process.env.TOKEN_SECRET);

    const { userId, projectRoleId, projectId } = decoded;

    const member = await Member.findOne({
      user: userId,
      project: projectId,
      projectRole: projectRoleId
    });

    if (!member) {
      return res.status(404).json({ message: 'Invitación no encontrada' });
    }

    member.invitationStatus = 'rejected';
    await member.save();

    res.json({ message: 'Invitación rechazada correctamente' });
  } catch (error) {
    console.error('Error al rechazar la invitación:', error);
    res.status(500).json({ message: 'Error al rechazar la invitación', error });
  }
};

module.exports = MemberController;