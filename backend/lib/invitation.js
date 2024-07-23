const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

// Generar token con expiración de 24 horas
const generateInvitationToken = (userId, userRoleId, projectRoleId, projectId) => {
  return jwt.sign({ userId, userRoleId, projectRoleId, projectId}, process.env.TOKEN_SECRET, { expiresIn: '24h' });
};

// Función para enviar correo de invitación
const sendInvitationEmail = async (to, subject, htmlContent) => {
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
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

  await transporter.sendMail(mailOptions);
};

module.exports = { generateInvitationToken, sendInvitationEmail };
