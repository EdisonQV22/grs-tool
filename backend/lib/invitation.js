const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

// Generar token con expiración de 24 horas
const generateInvitationToken = (userId, userRoleId, projectRoleId, projectId) => {
  return jwt.sign({ userId, userRoleId, projectRoleId, projectId}, process.env.TOKEN_SECRET, { expiresIn: '24h' });
};

// Función para enviar correo de invitación
// const sendInvitationEmail = async (to, subject, htmlContent) => {
//   const transporter = nodemailer.createTransport({
//     host: 'smtp.gmail.com',
//     port: 587,
//     secure: false,
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS,
//     },
//   });

//   const mailOptions = {
//     from: process.env.EMAIL_USER,
//     to: to,
//     subject: subject,
//     html: htmlContent,
//   };

//   await transporter.sendMail(mailOptions);
// };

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

async function sendInvitationEmail(to, subject, emailHtml) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: to,
    subject: subject,
    html: emailHtml,
  };
  try {
    let info= await transporter.sendMail(mailOptions);
    console.log('Correo enviado: %s', info)
  } catch (error) {
    console.error('Error al enviar el correo: ',error);
  }
  
}
module.exports = { generateInvitationToken, sendInvitationEmail };
