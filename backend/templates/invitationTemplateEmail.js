function generateInvitationEmailTemplate(nameUser,projectName, invitationLink) {
    return `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            <h2 style="color: #333;">Invitación</h2>
            <p>Hola ${nameUser} 👋, has sido invitado a ser parte del siguiente proyecto: </p>
            <p><strong>${projectName}</strong></p>
            <p>Ingresa en el siguiente enlace para aceptar la invitación:</p>
            <a href="${invitationLink}">Enlace de invitación</a>
            <p style="font-Size: 10px;">Nota: El enlace tiene una duración de 24 horas</p>
        </div>
    `;
}

module.exports = generateInvitationEmailTemplate;